import type { createClient } from "@insforge/sdk";

type InsforgeClient = ReturnType<typeof createClient>;

const DEFAULT_STATS = {
  solved_count: 0,
  total_submissions: 0,
  success_rate: 0,
  weak_topics: ["Recursion", "Dynamic Programming"],
  strong_topics: ["Arrays", "Stacks"],
  streak: 1,
  coins: 100,
  badges: ["Novice Scholar"],
};

export function statsToApi(row: Record<string, unknown>) {
  return {
    solvedCount: row.solved_count as number,
    totalSubmissions: row.total_submissions as number,
    successRate: row.success_rate as number,
    weakTopics: row.weak_topics as string[],
    strongTopics: row.strong_topics as string[],
    streak: row.streak as number,
    coins: row.coins as number,
    badges: row.badges as string[],
  };
}

export function submissionToApi(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    problemId: row.problem_id as number,
    language: row.language as string,
    code: row.code as string,
    status: row.status as string,
    executionTime: (row.execution_time as string) || "12ms",
    timestamp: row.created_at as string,
    error: row.error as string | undefined,
  };
}

export async function getUserState(client: InsforgeClient, userId: string) {
  const { data: statsRow } = await client.database
    .from("user_stats")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  const { data: submissions } = await client.database
    .from("submissions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const stats = statsRow ? statsToApi(statsRow) : statsToApi(DEFAULT_STATS);

  return {
    userStats: stats,
    submissions: (submissions ?? []).map((s) => submissionToApi(s)),
  };
}

export async function ensureUserStats(client: InsforgeClient, userId: string) {
  const { data: existing } = await client.database
    .from("user_stats")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (!existing) {
    await client.database.from("user_stats").insert([
      { user_id: userId, ...DEFAULT_STATS },
    ]);
  }
}

export async function recordSubmission(
  client: InsforgeClient,
  userId: string,
  body: {
    problemId: number;
    language: string;
    code: string;
    status: string;
    executionTime?: string;
    error?: string;
    topic?: string;
  }
) {
  await ensureUserStats(client, userId);

  const { data: inserted, error: insertErr } = await client.database
    .from("submissions")
    .insert([
      {
        user_id: userId,
        problem_id: body.problemId,
        language: body.language,
        code: body.code,
        status: body.status,
        execution_time: body.executionTime || "12ms",
        error: body.error,
        topic: body.topic,
      },
    ])
    .select()
    .single();

  if (insertErr || !inserted) {
    throw new Error(insertErr?.message ?? "Failed to save submission");
  }

  const { data: allSubs } = await client.database
    .from("submissions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const submissions = allSubs ?? [];
  const acceptedSubs = submissions.filter((s) => s.status === "Accepted");
  const uniqueSolved = new Set(acceptedSubs.map((s) => s.problem_id)).size;
  const totalSubmissions = submissions.length;
  const successRate =
    totalSubmissions > 0
      ? Math.round((acceptedSubs.length / totalSubmissions) * 100)
      : 0;

  const { data: statsRow } = await client.database
    .from("user_stats")
    .select("*")
    .eq("user_id", userId)
    .single();

  let coins = (statsRow?.coins as number) ?? 100;
  let badges = [...((statsRow?.badges as string[]) ?? ["Novice Scholar"])];

  const wasAlreadySolved = submissions
    .filter((s) => s.id !== inserted.id && s.status === "Accepted")
    .some((s) => s.problem_id === body.problemId);

  if (body.status === "Accepted" && !wasAlreadySolved) {
    coins += 25;
    if (coins > 200 && !badges.includes("Algorithm Maestro")) {
      badges.push("Algorithm Maestro");
    }
  }

  const errorProneTopics = new Set<string>();
  const goodTopics = new Set<string>();
  submissions.forEach((sub) => {
    const probTopic = (sub.topic as string) || body.topic || "Arrays";
    if (sub.status === "Accepted") goodTopics.add(probTopic);
    else errorProneTopics.add(probTopic);
  });

  const strongTopics =
    goodTopics.size > 0
      ? Array.from(goodTopics).slice(0, 3)
      : ["Arrays", "Stacks"];
  const weakTopics =
    Array.from(errorProneTopics)
      .filter((t) => !goodTopics.has(t))
      .slice(0, 3);
  const finalWeak =
    weakTopics.length > 0 ? weakTopics : ["Recursion", "Dynamic Programming"];

  await client.database
    .from("user_stats")
    .update({
      total_submissions: totalSubmissions,
      solved_count: uniqueSolved,
      success_rate: successRate,
      coins,
      badges,
      strong_topics: strongTopics,
      weak_topics: finalWeak,
    })
    .eq("user_id", userId);

  const stats = statsToApi({
    ...statsRow,
    total_submissions: totalSubmissions,
    solved_count: uniqueSolved,
    success_rate: successRate,
    coins,
    badges,
    strong_topics: strongTopics,
    weak_topics: finalWeak,
  });

  return {
    submission: submissionToApi(inserted),
    stats,
  };
}

export function discussionToApi(
  row: Record<string, unknown>,
  comments: Record<string, unknown>[] = []
) {
  return {
    id: String(row.id),
    problemId: row.problem_id as number | undefined,
    author: row.author as string,
    title: row.title as string,
    content: row.content as string,
    likes: row.likes as number,
    commentsCount: comments.length,
    timestamp: row.created_at as string,
    tags: row.tags as string[],
    comments: comments.map((c) => ({
      id: String(c.id),
      author: c.author as string,
      content: c.content as string,
      timestamp: c.created_at as string,
    })),
  };
}

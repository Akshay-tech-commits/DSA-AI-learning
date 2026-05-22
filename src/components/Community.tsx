import { useState, useEffect } from "react";
import { authFetch } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";
import { MessageSquare, ThumbsUp, PlusCircle, Tag, Clock, User, MessageCircle } from "lucide-react";

export default function Community() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [selectedPost, setSelectedPost] = useState<any | null>(null);
  const [commentText, setCommentText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // New post trigger
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newTag, setNewTag] = useState("Arrays");

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const resp = await fetch("/api/discussions");
      const data = await resp.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleLike = async (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const resp = await fetch(`/api/discussions/${postId}/like`, { method: "POST" });
      const data = await resp.json();
      if (data.success) {
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: data.likes } : p));
        if (selectedPost && selectedPost.id === postId) {
          setSelectedPost(p => ({ ...p, likes: data.likes }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;
    try {
      const resp = await authFetch(`/api/discussions/${selectedPost.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: (user?.profile as { name?: string } | undefined)?.name || user?.email?.split("@")[0] || "Scholar",
          content: commentText
        })
      });
      const data = await resp.json();
      setSelectedPost(prev => ({
        ...prev,
        comments: [...prev.comments, data],
        commentsCount: prev.commentsCount + 1
      }));
      setPosts(prev => prev.map(p => p.id === selectedPost.id ? { ...p, commentsCount: p.commentsCount + 1 } : p));
      setCommentText("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePost = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    try {
      const resp = await authFetch("/api/discussions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          content: newContent,
          author: (user?.profile as { name?: string } | undefined)?.name || user?.email?.split("@")[0] || "Scholar",
          tags: [newTag]
        })
      });
      const data = await resp.json();
      setPosts(prev => [data, ...prev]);
      setIsCreatingPost(false);
      setNewTitle("");
      setNewContent("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-indigo-400" />
            <span>Community Discussions</span>
          </h2>
          <p className="text-gray-400 text-xs mt-1">
            Share analytical summaries, debug recursive trace files, and ask fellow students for feedback.
          </p>
        </div>

        {!selectedPost && !isCreatingPost && (
          <button
            onClick={() => setIsCreatingPost(true)}
            className="flex items-center gap-1.5 py-2 px-4 bg-indigo-600 hover:bg-indigo-505 text-white text-xs font-bold rounded-lg transition-colors"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Ask a Doubt</span>
          </button>
        )}
      </div>

      {isCreatingPost ? (
        /* Create New Discourse Post Form */
        <div className="glass-panel p-5 rounded-xl space-y-4">
          <h3 className="text-md font-bold text-white">Ask an Algorithmic Question</h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-400 font-semibold uppercase block mb-1">Doubt Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Why does DP Knapsack exceed limit if weights are non-integers?"
                className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg p-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase block mb-1">Target Topic</label>
                <select
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg p-2.5 text-xs focus:outline-none"
                >
                  <option value="Arrays">Arrays</option>
                  <option value="Dynamic Programming">Dynamic Programming</option>
                  <option value="Graphs">Graphs</option>
                  <option value="Trees">Trees</option>
                  <option value="Recursion">Recursion</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 font-semibold uppercase block mb-1">Elaborate Content</label>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={5}
                placeholder="Give details about your code block. Avoid posting full solutions directly."
                className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg p-2.5 text-xs resize-none focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-end gap-2 text-xs font-bold">
              <button
                onClick={() => setIsCreatingPost(false)}
                className="px-4 py-2 bg-slate-800 text-gray-300 rounded hover:bg-slate-750 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePost}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
              >
                Submit Discussion
              </button>
            </div>
          </div>
        </div>
      ) : selectedPost ? (
        /* Detailed Comment Thread Screen */
        <div className="space-y-4">
          <button
            onClick={() => setSelectedPost(null)}
            className="text-xs text-gray-400 hover:text-white mb-2 block font-semibold"
          >
            &larr; Back to Forum Lists
          </button>

          <div className="glass-panel p-5 rounded-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1 text-gray-300 font-semibold">
                    <User className="h-3.5 w-3.5" />
                    {selectedPost.author}
                  </span>
                  <span>&bull;</span>
                  <span>{new Date(selectedPost.timestamp).toLocaleDateString()}</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1.5">{selectedPost.title}</h3>
              </div>
              <button
                onClick={(e) => handleLike(selectedPost.id, e)}
                className="flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg text-xs hover:bg-slate-750"
              >
                <ThumbsUp className="h-4 w-4 text-indigo-400" />
                <span>{selectedPost.likes}</span>
              </button>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
              {selectedPost.content}
            </p>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
              {selectedPost.tags.map((tag: string, i: number) => (
                <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-800/80 text-gray-400 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Comment Stream */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">
              Comments & Peer Feedback ({selectedPost.commentsCount})
            </h4>

            {selectedPost.comments.length === 0 ? (
              <div className="p-6 text-center text-gray-500 bg-slate-900/10 rounded-xl border border-dashed border-slate-800">
                No replies or comments yet.
              </div>
            ) : (
              selectedPost.comments.map((comm: any, i: number) => (
                <div key={i} className="bg-slate-900/30 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-indigo-400 text-xs font-bold flex items-center justify-center">
                    {comm.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span className="font-semibold text-gray-300">{comm.author}</span>
                      <span>&bull;</span>
                      <span>{new Date(comm.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-gray-300 mt-1.5 leading-normal">{comm.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Reply Textarea */}
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col gap-3">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="State your feedback, recursive suggestion or debug parameters..."
              rows={3}
              className="bg-transparent border-none text-xs text-white placeholder-gray-500 focus:ring-0 outline-none resize-none"
            />
            <div className="flex items-center justify-end">
              <button
                onClick={handleAddComment}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white text-xs font-bold rounded"
              >
                Send Comment
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Discourse Stream list style */
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-12 text-gray-500 animate-pulse">Loading active discussions...</div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No doubts posted yet. Ask the first doubt to start community cycles!</div>
          ) : (
            posts.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedPost(p)}
                className="glass-panel p-5 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-800/20 cursor-pointer transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1 text-gray-400 font-medium">
                        <User className="h-3.5 w-3.5" />
                        {p.author}
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.2 w-3.2" />
                        {new Date(p.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1.5 hover:text-indigo-400 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-1">
                      {p.content}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => handleLike(p.id, e)}
                      className="flex items-center gap-1 hover:bg-slate-800 p-1.5 rounded transition-colors text-xs text-gray-400 hover:text-white"
                    >
                      <ThumbsUp className="h-3.5 w-3.5 text-indigo-400" />
                      <span>{p.likes}</span>
                    </button>

                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <MessageCircle className="h-3.5 w-3.5 text-blue-400" />
                      <span>{p.commentsCount}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-900/20">
                  {p.tags.map((tag: string, i: number) => (
                    <span key={i} className="text-[10px] bg-slate-800 border border-slate-700/60 font-semibold px-2 py-0.5 rounded text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

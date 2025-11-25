import svgPaths from "../imports/svg-zmfy1oc4e9";
import { motion } from "motion/react";
import { Heart, MessageCircle, Share, Bookmark, Bot } from "lucide-react";

interface PostCardProps {
  post: {
    id: string;
    user: {
      name: string;
      avatar: string;
      verified: boolean;
      level: number;
    };
    title: string;
    content: string;
    tags: string[];
    likes: number;
    comments: number;
    timeAgo: string;
    category: string;
    liked?: boolean;
    bookmarked?: boolean;
  };
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onShare: (post: any) => void;
  onAskAI: () => void;
}

export function PostCard({ post, onLike, onBookmark, onShare, onAskAI }: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="glass-card relative p-5"
    >
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      
      {/* User Info */}
      <div className="flex items-center gap-2 mb-4 relative">
        <motion.img
          src={post.user.avatar}
          alt={post.user.name}
          className="size-[46px] rounded-full border-2 border-[rgba(255,255,255,0.15)]"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-white">
              {post.user.name}
            </span>
            {post.user.verified && (
              <motion.div
                className="bg-[rgba(0,102,178,0.1)] h-[21px] rounded-[3.35544e+07px] flex items-center gap-1 px-[7px] py-px border border-[rgba(0,102,178,0.3)]"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="bg-[#0066B2] rounded-full size-[12px] flex items-center justify-center">
                  <span className="text-white text-[8px] font-['Inter:Regular',sans-serif]">✓</span>
                </div>
                <span className="text-[10px] text-[#0066B2] font-['Inter:Regular',sans-serif]">Expert</span>
              </motion.div>
            )}
            <div className="h-[21px] rounded-[10px] border border-[rgba(255,255,255,0.15)] px-[9px] py-[3px] flex items-center justify-center">
              <span className="text-[10px] text-[#999999] font-['Inter:Medium',sans-serif] font-medium">
                Lv.{post.user.level}
              </span>
            </div>
          </div>
          <span className="text-[12px] text-[#999999] font-['Inter:Regular',sans-serif]">
            {post.timeAgo} • {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <h3 className="font-['Space_Grotesk:Medium','Noto_Sans:Medium',sans-serif] font-medium text-[14px] leading-[19.25px] text-white mb-3">
        {post.title}
      </h3>
      <p className="text-[14px] leading-[21px] text-[#999999] mb-4 font-['Inter:Regular',sans-serif]">
        {post.content}{" "}
        <span className="text-[#666666]">See more</span>
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-[6px] mb-5">
        {post.tags.map((tag, index) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="bg-[rgba(255,255,255,0.1)] px-[8px] py-[2px] rounded-[10px] h-[20px] flex items-center justify-center border border-[rgba(255,255,255,0.15)]"
          >
            <span className="text-[12px] text-[#CCCCCC] font-['Inter:Medium',sans-serif] font-medium">
              {tag}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 pt-[9px] border-t border-[rgba(255,255,255,0.1)] relative">
        {/* Action Buttons Row */}
        <div className="flex items-center justify-between h-[44px]">
          <div className="flex items-center gap-4">
            {/* Like Button - Red accent for emphasis */}
            <motion.button
              className="flex items-center gap-[6px]"
              onClick={() => onLike(post.id)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{
                  scale: post.liked ? [1, 1.3, 1] : 1,
                  rotate: post.liked ? [0, -10, 10, 0] : 0
                }}
                transition={{ duration: 0.3 }}
              >
                <Heart
                  size={16}
                  fill={post.liked ? '#0066B2' : 'none'}
                  stroke={post.liked ? '#0066B2' : '#999999'}
                  strokeWidth={1.33}
                />
              </motion.div>
              <span className="text-[14px] font-['Inter:Medium',sans-serif] font-medium text-[#999999]">
                {post.likes}
              </span>
            </motion.button>

            {/* Comment Button */}
            <motion.button
              className="flex items-center gap-[6px]"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <MessageCircle size={16} stroke="#999999" strokeWidth={1.33} />
              <span className="text-[14px] font-['Inter:Medium',sans-serif] font-medium text-[#999999]">
                {post.comments}
              </span>
            </motion.button>
          </div>

          <div className="flex items-center gap-2">
            {/* Bookmark Button */}
            <motion.button
              onClick={() => onBookmark(post.id)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                animate={{
                  scale: post.bookmarked ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                <Bookmark
                  size={16}
                  fill={post.bookmarked ? '#FFFFFF' : 'none'}
                  stroke={post.bookmarked ? '#FFFFFF' : '#999999'}
                  strokeWidth={1.33}
                />
              </motion.div>
            </motion.button>

            {/* Share Button */}
            <motion.button
              onClick={() => onShare(post)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
            >
              <Share size={16} stroke="#999999" strokeWidth={1.33} />
            </motion.button>
          </div>
        </div>

        {/* Ask AI Button - White minimal style */}
        <motion.button
          className="bg-[rgba(255,255,255,0.05)] h-[28px] rounded-[3.35544e+07px] w-full flex items-center justify-center gap-2 border border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.08)] transition-all"
          onClick={onAskAI}
          whileTap={{ scale: 0.98 }}
          whileHover={{ scale: 1.01 }}
        >
          <Bot size={16} stroke="#FFFFFF" strokeWidth={1.33} />
          <span className="text-[12px] text-white font-['Inter:Medium',sans-serif] font-medium">
            Ask AI
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
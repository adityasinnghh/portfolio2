interface CodeCommentProps {
  children: string;
  className?: string;
}

const CodeComment = ({ children, className = '' }: CodeCommentProps) => {
  return (
    <span className={`text-muted-foreground italic ${className}`}>
      {'// '}{children}
    </span>
  );
};

export default CodeComment;

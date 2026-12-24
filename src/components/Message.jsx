/** A centered message for empty lists, missing pages and errors */
const Message = ({ title, text, image, children }) => {
  return (
    <div className="flex flex-col items-center text-center gap-4 py-16">
      {image ? <img src={image} className="h-36" alt="" /> : null}
      <h1 className="text-2xl font-bold">{title}</h1>
      {text ? <p className="text-muted max-w-sm">{text}</p> : null}
      {children}
    </div>
  );
};

export default Message;

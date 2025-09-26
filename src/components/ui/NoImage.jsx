import No from "../../assets/jpg/no.jpg";

const NoImage = ({
  item, 
  width="auto", 
  height="auto",
  noImageClassName="",
  className="",
  alt="",
  ...props
}) => {
  if (item === "" || item === null || item === undefined) {
    item = (
      <img 
        width={width} 
        height={height} 
        src={No} 
        alt={alt || "no-image"} 
        className={`${className} ${noImageClassName}`}
        {...props}
      />
    )
  }
  
  return (
    <img 
      src={item} 
      alt={alt || "image"}
      className={className}
      {...props}
    />
  )
}

export default NoImage;

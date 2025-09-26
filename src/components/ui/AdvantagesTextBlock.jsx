import NoImage from "./NoImage";

const AdvantagesTextBlock = ({ key, icon, title, description }) => {
  return (
    <div key={key} className="flex items-center gap-4">
      <NoImage item={icon} />
      <div>
        <p className="font-semibold text-[18px]">{title}</p>
        <p className="text-[14px] description">{description}</p>
      </div>
    </div>
  )
}

export default AdvantagesTextBlock;

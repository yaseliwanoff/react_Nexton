import ArrowRight from "../../assets/icons/arrow-right.svg";

const ExploringBlock = ({ title, description }) => {
  return (
    <div 
      style={{ padding: "40px" }} 
      className="rounded-[16px] border border-[#E5E7EB] w-[418px] flex-shrink-0 flex justify-between items-center"
    >
      <div>
        <h3 className="text-[24px] font-semibold">{title}</h3>
        <p className="text-[14px] text-[#4B5563]">{description}</p>
      </div>
      <div>
        <button style={{ paddingLeft: "12px"}} className="flex gap-2.5 items-center cursor-pointer uppercase text-[14px] border-l-2 border-[#E5E7EB]]">shop now <img src={ArrowRight} alt="arrow right" /></button>
      </div>
    </div>
  )
}

export default ExploringBlock;

const BuiltSlider = () => {
  const builtFor = [
    "analysts",
    "developers",
    "institutions",
    "individuals",
    "enterprises",
    "traders",
    "analysts",
    "developers",
    "institutions",
    "individuals",
    "enterprises",
    "traders",
    "analysts",
    "developers",
    "institutions",
    "individuals",
    "enterprises",
    "traders",
    "analysts",
    "developers",
    "institutions",
    "individuals",
    "enterprises",
    "traders",
  ];
  return (
    <div className="flex items-center py-6 gap-5">
      {builtFor.map((text, index) => (
        <div
          key={index}
          className="flex items-center justify-center gap-2 uppercase font-apfel font-bold"
        >
          built for {text}
          {starSvg}
        </div>
      ))}
    </div>
  );
};

const starSvg = (
  <svg
    width="15"
    height="14"
    viewBox="0 0 15 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.8468 0.344482L9.47365 5.35141H14.7382L10.4791 8.44586L12.1059 13.4528L7.8468 10.3583L3.58765 13.4528L5.2145 8.44586L0.955357 5.35141H6.21995L7.8468 0.344482Z"
      fill="#D9D9D9"
    />
  </svg>
);

export default BuiltSlider;

"use client";
import Image from "next/image";

const getTrendColor = (current, previous) => {
  if (current > previous) {
    return "green";
  } else if (current < previous) {
    return "red";
  }
  return "gray";
};

const TrendingTable = ({ coins }) => {
  if (coins.length === 0) {
    return (
      <p className="text-center text-white">No trending coins available.</p>
    );
  }

  return (
    <div className="w-full max-h-[95%] overflow-auto rounded-t-lg border-t-[2.8px] border-[#182542] bg-[#0E1125] p-5">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b-[1.4px] pb-3 border-[#182542]">
          <h1 className="text-[24px]">Market Cap</h1>
        </div>
        {coins.map((coin, index) => {
          const trendColor = getTrendColor(
            coin.marketCapCurrent,
            coin.marketCapPrevious
          );

          return (
            <div
              key={index}
              className="w-full flex justify-between items-center py-3 px-3.5 bg-[#07071D] rounded-full"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={coin.logo}
                  alt={coin.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="text-white">{coin.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#627FFF]">{coin.marketCap}</span>
              </div>
              <div className="hidden md:block">
                <SvgRender index={index} coin={coin.name} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SvgRender = ({ index, color }) => {
  if (index % 3 === 0) {
    return (
      <svg
        width="101"
        height="35"
        viewBox="0 0 101 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.8193 2.11671C6.07896 2.07159 5.62805 8.21484 1.43143 13.0356V34.355H99.5794V14.1779C95.6391 14.1779 92.7735 16.5625 88.8332 15.7284C84.8728 14.89 89.7514 5.59733 85.9676 5.09998C82.6177 4.65966 83.2049 11.4922 79.8781 12.1463C75.9516 12.9184 76.3197 5.48741 72.3558 5.09998C68.9859 4.7706 67.7926 8.70745 64.4754 9.50864C56.8276 11.3558 52.5347 -1.62556 45.4905 2.47863C40.1562 5.5866 43.5102 15.1988 37.61 15.374C33.5762 15.4937 33.2914 10.6854 29.3713 9.50864C26.6533 8.69271 24.9342 10.2784 22.2073 9.50864C17.5157 8.18427 16.6327 2.15454 11.8193 2.11671Z"
          fill="url(#paint0_linear_541_1662)"
          fillOpacity="0.2"
        />
        <path
          d="M1.43161 12.0183C5.62823 8.10143 6.43735 1.9519 12.1777 1.98856C16.9911 2.01931 17.5158 8.07659 22.2074 9.15265C24.9344 9.77809 26.6535 8.4897 29.3715 9.15265C33.2916 10.1088 33.9346 14.9812 37.9684 14.8839C43.8686 14.7416 40.5146 4.51379 45.8489 1.98856C52.8931 -1.34609 56.8278 10.6534 64.4755 9.15265C67.7928 8.50168 68.9861 5.30298 72.356 5.57061C76.3199 5.8854 76.31 12.6456 80.2365 12.0183C83.5633 11.4868 82.6179 5.21285 85.9678 5.57061C89.7516 5.9747 85.5508 12.959 88.8334 14.8839C92.3474 16.9445 95.2811 12.7349 99.5795 14.8839"
          stroke="#5570E3"
          strokeWidth="2.14922"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_541_1662"
            x1="50.5054"
            y1="1.67175"
            x2="50.5054"
            y2="34.355"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#5570E3" />
            <stop offset="1" stopColor="#5570E3" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  } else if (index % 3 === 1) {
    return (
      <svg
        width="98"
        height="36"
        viewBox="0 0 98 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.4911 3.63211C11.067 2.83873 8.57524 11.3776 1.58087 16.3406V35.7718H96.8632V7.36989C92.5283 11.0271 88.813 12.2513 83.2514 11.8552C75.9727 11.3368 74.7815 1.1188 67.4904 1.38944C57.9677 1.74292 61.1176 19.124 51.7295 20.8259C43.5851 22.3024 38.1177 16.3403 32.3864 11.8552C27.6648 8.16028 25.369 4.1857 19.4911 3.63211Z"
          fill="url(#paint0_linear_541_1680)"
          fillOpacity="0.2"
        />
        <path
          d="M1.58087 15.7174C8.57524 10.9612 11.067 2.77812 19.4911 3.53844C25.369 4.06897 27.6648 7.87794 32.3864 11.4189C38.1177 15.7171 43.5851 21.4308 51.7294 20.0158C61.1176 18.3848 57.9677 1.72797 67.4904 1.38922C74.7815 1.12985 75.9727 10.9221 83.2514 11.4189C88.8129 11.7985 92.5283 10.6253 96.8632 7.12048"
          stroke="#F7931A"
          strokeWidth="2.14922"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_541_1680"
            x1="49.222"
            y1="1.38416"
            x2="49.222"
            y2="35.7718"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F7931A" />
            <stop offset="1" stopColor="#F7931A" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  } else if (index % 3 === 2) {
    return (
      <svg
        width="100"
        height="37"
        viewBox="0 0 100 37"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.7747 2.23996C12.2413 -0.0958995 8.70579 9.75671 1.43164 14.7927V37.0014H98.8632V7.25482C93.7998 10.6752 89.9247 11.7823 83.8186 11.5533C75.6916 11.2484 72.3231 -0.237387 64.4756 1.89739C56.9117 3.95498 60.6848 16.7657 53.013 18.3748C46.396 19.7626 44.6778 12.3878 37.9685 11.5533C35.1921 11.2079 33.5138 12.2507 30.8044 11.5533C25.628 10.2207 25.9301 3.65117 20.7747 2.23996Z"
          fill="url(#paint0_linear_541_1693)"
          fillOpacity="0.2"
        />
        <path
          d="M1.43164 14.7928C8.70579 9.75685 11.5249 -0.438409 20.0583 1.89745C25.2137 3.30866 24.9116 9.87824 30.088 11.2108C32.7974 11.9082 34.4757 10.8654 37.2521 11.2108C43.9614 12.0453 46.3959 19.7627 53.013 18.3748C60.6848 16.7658 56.9117 3.95504 64.4756 1.89745C72.3231 -0.237328 74.9752 10.9059 83.1022 11.2108C89.2083 11.4398 93.0834 10.3327 98.1468 6.91231"
          stroke="#F5C861"
          strokeWidth="2.14922"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_541_1693"
            x1="50.1474"
            y1="1.63293"
            x2="50.1474"
            y2="37.0014"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F5C861" />
            <stop offset="1" stopColor="#F5C861" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
};

export default TrendingTable;

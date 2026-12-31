import * as React from "react";

type TimelyLogoProps = {
  width?: string | number;
  height?: string | number;
  className?: string;
  mode?: "light" | "dark";
};

export const AppLogo: React.FC<TimelyLogoProps> = ({
  width = "48",
  height = "48",
  className,
  mode = "dark",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1250 1250"
    width={width}
    height={height}
    fill={mode === "light" ? "#ffffff" : "#000000"}
    className={className}
    role="img"
    aria-label="Timely"
  >
    <path d="M115 259H400Q420 259 435 275L703 545Q710 552 710 562H115A58 58 0 0 1 57 504V317A58 58 0 0 1 115 259Z" />
    <path d="M710 562V1178A50 50 0 0 1 660 1228H422A50 50 0 0 1 372 1178V890Q372 868 387 855L680 562Z" />
    <path d="M663 25H1149A48 48 0 0 1 1197 73V545A48 48 0 0 1 1149 593H930A48 48 0 0 1 882 545V335A8 8 0 0 0 874 327H663A48 48 0 0 1 615 279V73A48 48 0 0 1 663 25Z" />
  </svg>
);

export const AppLogoWithText: React.FC<TimelyLogoProps> = ({
  width = "850",
  height = "190",
  className,
  mode = "dark",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 850 190"
    fill={mode === "light" ? "#ffffff" : "#000000"}
    className={className}
    role="img"
    aria-label="Timely"
  >
    <title>Timely</title>
    <g transform="translate(15 20) scale(0.12)">
      <path d="M115 259H400Q420 259 435 275L703 545Q710 552 710 562H115A58 58 0 0 1 57 504V317A58 58 0 0 1 115 259Z" />
      <path d="M710 562V1178A50 50 0 0 1 660 1228H422A50 50 0 0 1 372 1178V890Q372 868 387 855L680 562Z" />
      <path d="M663 25H1149A48 48 0 0 1 1197 73V545A48 48 0 0 1 1149 593H930A48 48 0 0 1 882 545V335A8 8 0 0 0 874 327H663A48 48 0 0 1 615 279V73A48 48 0 0 1 663 25Z" />
    </g>
    <g transform="translate(205 34)">
      <path d="M0 10H72V24H43V110H29V24H0Z" />
      <path d="M91 39H105V110H91Z" />
      <path d="M91 10H105V24H91Z" />
      <path d="M126 110V39H140V48C146 41 154 36 165 36C178 36 187 43 190 54C196 42 207 36 219 36C238 36 249 49 249 69V110H235V69C235 56 230 49 219 49C207 49 200 57 200 70V110H186V69C186 56 180 49 169 49C157 49 140 57 140 70V110Z" />
      <path
        fillRule="evenodd"
        d="M264 73C264 51 279 36 301 36C324 36 339 52 339 75V80H278C280 93 288 101 302 101C313 101 321 96 327 88L338 96C330 107 317 113 302 113C279 113 264 97 264 73ZM279 68H324C322 56 313 48 301 48C290 48 281 56 279 68Z"
      />
      <path d="M353 10H367V110H353Z" />
      <path d="M383 39H398L421 91L444 39H459L425 116C416 135 408 143 391 143H385V130H391C400 130 405 125 410 113Z" />
    </g>
  </svg>
);

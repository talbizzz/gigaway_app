/* This component is generated automatically by generateAssets.py. Do not edit it manually. 
The component getAsset() helps us to use our theme on the svgs and make importing easier.
To update please run `npm run generateAssets.ts`*/
import { useStyles } from "../../styles/theme";
import React from "react";
import { SvgProps } from "react-native-svg";
import ArrowRight from "../../assets/svgs/ArrowRight.svg";

export type SVGName = "ArrowRight";

const svgs: {
  [name: string]: React.FC<
    SvgProps & { primary?: string | undefined; secondary?: string | undefined }
  >;
} = { ArrowRight: ArrowRight };

type Props = {
  name: SVGName;
  primaryColor?: string;
  secondaryColor?: string;
} & SvgProps;

export const ThemeSVG = (props: Props) => {
  const { name, primaryColor, secondaryColor } = props;
  const theme = useStyles();
  const Icon = svgs[name];
  return (
    <Icon
      {...props}
      primary={primaryColor ?? theme.colors.primary}
      secondary={secondaryColor ?? theme.colors.medium}
    />
  );
};

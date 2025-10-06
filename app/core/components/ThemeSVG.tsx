/* This component is generated automatically by generateAssets.py. Do not edit it manually. 
The component getAsset() helps us to use our theme on the svgs and make importing easier.
To update please run `npm run generateAssets.ts`*/
import { useStyles } from "../../styles/theme";
import React from "react";
import { SvgProps } from "react-native-svg";
import ArrowRight from "../../assets/svgs/ArrowRight.svg";
import Back from "../../assets/svgs/Back.svg";
import Chat from "../../assets/svgs/Chat.svg";
import Checkmark from "../../assets/svgs/Checkmark.svg";
import Close from "../../assets/svgs/Close.svg";
import Coffee from "../../assets/svgs/Coffee.svg";
import Comment from "../../assets/svgs/Comment.svg";
import DrinkIcon from "../../assets/svgs/DrinkIcon.svg";
import Edit from "../../assets/svgs/Edit.svg";
import Eye from "../../assets/svgs/Eye.svg";
import EyeOff from "../../assets/svgs/EyeOff.svg";
import Feed from "../../assets/svgs/Feed.svg";
import GoogleLogo from "../../assets/svgs/GoogleLogo.svg";
import Heart from "../../assets/svgs/Heart.svg";
import Home from "../../assets/svgs/Home.svg";
import HouseIcon from "../../assets/svgs/HouseIcon.svg";
import Localisation from "../../assets/svgs/Localisation.svg";
import Mail from "../../assets/svgs/Mail.svg";
import MapPin from "../../assets/svgs/MapPin.svg";
import Marketplace from "../../assets/svgs/Marketplace.svg";
import Mute from "../../assets/svgs/Mute.svg";
import Plus from "../../assets/svgs/Plus.svg";
import Post from "../../assets/svgs/Post.svg";
import Profile from "../../assets/svgs/Profile.svg";
import Scanner from "../../assets/svgs/Scanner.svg";
import Schedule from "../../assets/svgs/Schedule.svg";
import Search from "../../assets/svgs/Search.svg";
import Service from "../../assets/svgs/Service.svg";
import Trip from "../../assets/svgs/Trip.svg";
import Unmute from "../../assets/svgs/Unmute.svg";

export type SVGName =
  | "ArrowRight"
  | "Back"
  | "Chat"
  | "Checkmark"
  | "Close"
  | "Coffee"
  | "Comment"
  | "DrinkIcon"
  | "Edit"
  | "Eye"
  | "EyeOff"
  | "Feed"
  | "GoogleLogo"
  | "Heart"
  | "Home"
  | "HouseIcon"
  | "Localisation"
  | "Mail"
  | "MapPin"
  | "Marketplace"
  | "Mute"
  | "Plus"
  | "Post"
  | "Profile"
  | "Scanner"
  | "Schedule"
  | "Search"
  | "Service"
  | "Trip"
  | "Unmute";

const svgs: {
  [name: string]: React.FC<
    SvgProps & { primary?: string | undefined; secondary?: string | undefined }
  >;
} = {
  ArrowRight: ArrowRight,
  Back: Back,
  Chat: Chat,
  Checkmark: Checkmark,
  Close: Close,
  Coffee: Coffee,
  Comment: Comment,
  DrinkIcon: DrinkIcon,
  Edit: Edit,
  Eye: Eye,
  EyeOff: EyeOff,
  Feed: Feed,
  GoogleLogo: GoogleLogo,
  Heart: Heart,
  Home: Home,
  HouseIcon: HouseIcon,
  Localisation: Localisation,
  Mail: Mail,
  MapPin: MapPin,
  Marketplace: Marketplace,
  Mute: Mute,
  Plus: Plus,
  Post: Post,
  Profile: Profile,
  Scanner: Scanner,
  Schedule: Schedule,
  Search: Search,
  Service: Service,
  Trip: Trip,
  Unmute: Unmute,
};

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

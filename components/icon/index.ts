import { createElement, memo } from "react";
import { SvgProps } from "react-native-svg";
import { useColorScheme } from "@/hooks";
import { type IconName } from "../../types/icons";

import { iconMap } from "./icon-map";
export interface IconProps extends SvgProps {
  name: IconName;
}

const IconComponent = ({ name, ...props }: IconProps) => {
  const { colorScheme } = useColorScheme();
  const ResolvedIcon = iconMap[name][colorScheme ?? "light"];

  if (!ResolvedIcon) {
    return null;
  }

  return createElement(ResolvedIcon, props);
};

export const Icon = memo(IconComponent);

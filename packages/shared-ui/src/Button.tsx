import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styled } from "nativewind";

const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledText = styled(Text);

interface ButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  color = "#98E32F",
}) => {
  return (
    <StyledTouchableOpacity
      className="py-3 px-6 rounded-lg items-center justify-center my-2"
      style={{ backgroundColor: color }}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <StyledText className="text-white text-base font-bold">
        {title}
      </StyledText>
    </StyledTouchableOpacity>
  );
};

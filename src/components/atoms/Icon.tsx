import React from 'react';
import { ColorValue, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import  MaterialCommunityIcons  from '@react-native-vector-icons/material-design-icons';


export interface IconProps {
  icon?: 'ionicons' | 'material';
  name: any;
  size?: number;
  color?: ColorValue | string;
  className?: string; 
}

export const Icon: React.FC<IconProps> = ({ icon = 'ionicons', name ='alert', size = 24, color, className = '' }) => {
  // Fallback for now until Expo vector icons is wired up
  // Using simple emoji or text representation
  const getIcon = () => {

    if (icon === 'ionicons') {
      return <Ionicons name={name} size={size} color={color} />;
    }
    if (icon === 'material') {
      return <MaterialCommunityIcons name={name} size={size} color={color} />;
    }
    // Default to Ionicons if no valid icon set is provided
    return <Ionicons name={name} size={size} color={color} />;
    
  };

  return (
    <View className={`items-center justify-center ${className}`} >
      {getIcon()}
    </View>
  );
};

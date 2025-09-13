import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Home, Compass, PlusCircle, MessageCircle, User } from 'lucide-react-native';

interface BottomNavBarProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
}

export default function BottomNavBar({ activeTab, onTabPress }: BottomNavBarProps) {
  const tabs = [
    { name: "Home", icon: Home },
    { name: "Map", icon: Compass },
    { name: "Add", icon: PlusCircle },
    { name: "Inbox", icon: MessageCircle },
    { name: "You", icon: User },
  ];

  return (
    <View className="flex flex-row justify-around items-center bg-white border-t border-gray-200 py-2 absolute bottom-0 left-0 right-0 shadow-[0_-2px_4px_rgba(0,0,0,0.1)]">
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => onTabPress(tab.name)}
          className="flex flex-col items-center"
        >
          <tab.icon
            size={24}
            color={activeTab === tab.name ? "#14B8A6" : "#9CA3AF"}
          />
          <Text
            className={`text-xs mt-1 ${
              activeTab === tab.name ? "text-[#14B8A6]" : "text-[#9CA3AF]"
            }`}
          >
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

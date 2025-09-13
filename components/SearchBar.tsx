import { View, TextInput, Text } from "react-native";
import { Search, MapPin } from "lucide-react-native";

export default function SearchBar({ placeholder = "Search LAVA", showLocation = true, userLocation }) {
  return (
    <View style={{
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "white",
      borderRadius: 12,
      paddingHorizontal: 20,
      marginTop:15,
      paddingTop: 10,
      paddingVertical: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }}>
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
        <Search size={20} color="#6B7280" style={{ marginRight: 8 }} />
        <TextInput placeholder={placeholder} placeholderTextColor="#6B7280" style={{ flex: 1, fontSize: 16 }} />
      </View>
      {showLocation && (
        <View style={{ flexDirection: "row", alignItems: "center", marginLeft: 16 }}>
          <MapPin size={20} color="#14B8A6" style={{ marginRight: 4 }} />
          {/* Use the userLocation prop here instead of a hardcoded string */}
          <Text style={{ color: "#14B8A6" }}>{userLocation}</Text>
        </View>
      )}
    </View>
  );
}

import { View, Text, Image, TouchableOpacity } from "react-native";
import { Heart, MapPin } from "lucide-react-native";

interface ProductProps {
  title: string;
  price: string;
  image: string;
  distance: string; // Now a dynamic prop
  tag?: string;
  tagColor?: string;
  liked?: boolean;
  shipping?: boolean;
}

export default function ProductCard({
  title,
  price,
  image,
  distance,
  tag,
  tagColor = "#3B82F6",
  liked = false,
  shipping = false
}: ProductProps) {
  return (
    <View style={{
      width: "48%",
      backgroundColor: "white",
      borderRadius: 12,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }}>
      <View>
        <Image
          source={{ uri: image }}
          style={{
            width: "100%",
            height: 120,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
        />
        <TouchableOpacity style={{ position: "absolute", top: 8, right: 8, backgroundColor: "white", borderRadius: 10, padding: 4 }}>
          <Heart size={20} color={liked ? "red" : "#6B7280"} />
        </TouchableOpacity>
        {tag && (
          <View style={{
            position: "absolute",
            bottom: 8,
            left: 8,
            backgroundColor: tagColor,
            borderRadius: 10,
            paddingHorizontal: 8,
            paddingVertical: 4,
          }}>
            <Text style={{ color: "white", fontSize: 12, fontWeight: "bold" }}>
              {tag}
            </Text>
          </View>
        )}
      </View>
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#1F2937" }}>{price}</Text>
        <Text style={{ fontSize: 14, color: "#4B5563" }}>{title}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
          <MapPin size={12} color="#9CA3AF" />
          {/* Display the dynamic distance prop */}
          <Text style={{ fontSize: 12, color: "#9CA3AF", marginLeft: 4 }}>{distance}</Text>
        </View>
        {shipping && (
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
            <Text style={{ fontSize: 12, color: "#14B8A6" }}>Shipping available</Text>
          </View>
        )}
      </View>
    </View>
  );
}

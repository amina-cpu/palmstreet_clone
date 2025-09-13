import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, Image, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import image1 from '../../assets/images/image1.jpg';
import image2 from '../../assets/images/image2.jpg';
import image3 from '../../assets/images/image3.jpg';
import image4 from '../../assets/images/image4.jpg';
import image5 from '../../assets/images/image5.jpg';
import image6 from '../../assets/images/image6.jpg';
import image7 from '../../assets/images/image7.jpg';
import image8 from '../../assets/images/image8.jpg';

// Mock data for the categories with proper icons
const categories = [
  { name: 'All', icon: '🌟', value: 'All' },
  { name: 'Plants', icon: '🪴', value: 'Plants' },
  { name: 'Reptiles + Critters', icon: '🐸🦎', value: 'Reptiles + Critters' },
  { name: 'Live Streams', icon: '📹', value: 'Live Streams' },
  { name: 'Auctions', icon: '🔨', value: 'Auctions' }
];

const { width, height } = Dimensions.get('window');

const videos = [
  {
    id: '1',
    isLive: true,
    viewers: '1123',
    title: 'LAST ONE IN HAS ROOT ROT !! ANTHURIUMS ONLY ...',
    user: 'FontanimalPlantHouse',
    userAvatarUrl: 'https://placehold.co/40x40/567d46/ffffff?text=F',
    image: image3,
    category: 'All',
    likes: 45,
    comments: 12,
  },
  {
    id: '2',
    isLive: true,
    viewers: '1007',
    title: 'Wacky Wednesday ✨',
    user: 'RarePlantFairy',
    userAvatarUrl: 'https://placehold.co/40x40/c276b6/ffffff?text=R',
    image: image2,
    category: 'Reptiles + Critters',
    likes: 89,
    comments: 23,
  },
  {
    id: '3',
    isLive: true,
    viewers: '423',
    title: 'Succulent and Cacti Live',
    user: 'GreenHouseCult',
    userAvatarUrl: 'https://placehold.co/40x40/73a985/ffffff?text=G',
    image: image7,
    category: 'Plants',
    likes: 34,
    comments: 8,
  },
  {
    id: '4',
    isLive: true,
    viewers: '339',
    title: 'Succ Wednesdays',
    user: 'SucculentGuy',
    userAvatarUrl: 'https://placehold.co/40x40/4e844a/ffffff?text=S',
    image: image4,
    category: 'Reptiles + Critters',
    likes: 67,
    comments: 15,
  },
  {
    id: '5',
    isLive: true,
    viewers: '1123',
    title: 'LAST ONE IN HAS ROOT ROT !! ANTHURIUMS ONLY ...',
    user: 'FontanimalPlantHouse',
    userAvatarUrl: 'https://placehold.co/40x40/567d46/ffffff?text=F',
    image: image1,
    category: 'Plants',
    likes: 45,
    comments: 12,
  },
  {
    id: '6',
    isLive: true,
    viewers: '1007',
    title: 'Wacky Wednesday ✨',
    user: 'RarePlantFairy',
    userAvatarUrl: 'https://placehold.co/40x40/c276b6/ffffff?text=R',
    image: image2,
    category: 'Live Streams',
    likes: 89,
    comments: 23,
  },
  {
    id: '7',
    isLive: true,
    viewers: '1123',
    title: 'Last one in has root rot !!',
    user: 'FontanimalPlantHouse',
    userAvatarUrl: 'https://placehold.co/40x40/567d46/ffffff?text=F',
    image: image5,
    category: 'Plants',
    likes: 78,
    comments: 19,
  },
  {
    id: '8',
    isLive: true,
    viewers: '1007',
    title: 'Wacky Wednesday ✨',
    user: 'RarePlantFairy',
    userAvatarUrl: 'https://placehold.co/40x40/c276b6/ffffff?text=R',
    image: image6,
    category: 'Plants',
    likes: 56,
    comments: 11,
  },
  {
    id: '9',
    isLive: true,
    viewers: '1007',
    title: 'Wacky Wednesday ✨',
    user: 'RarePlantFairy',
    userAvatarUrl: 'https://placehold.co/40x40/c276b6/ffffff?text=R',
    image: image1,
    category: 'Plants',
    likes: 56,
    comments: 11,
  },
  {
    id: '10',
    isLive: true,
    viewers: '1007',
    title: 'Wacky Wednesday ✨',
    user: 'RarePlantFairy',
    userAvatarUrl: 'https://placehold.co/40x40/c276b6/ffffff?text=R',
    image: image8,
    category: 'Plants',
    likes: 56,
    comments: 11,
  }
];

// Mock comments data
const mockComments = [
  {
    id: '1',
    username: 'PlantLover123',
    avatar: 'https://placehold.co/32x32/10B981/ffffff?text=P',
    text: 'Beautiful plants! How much for the anthurium?',
    timestamp: '2m ago'
  },
  {
    id: '2',
    username: 'GreenThumb87',
    avatar: 'https://placehold.co/32x32/8B5CF6/ffffff?text=G',
    text: 'I need that variegated one! 😍',
    timestamp: '5m ago'
  },
  {
    id: '3',
    username: 'CactiQueen',
    avatar: 'https://placehold.co/32x32/F59E0B/ffffff?text=C',
    text: 'Root rot is so scary! Thanks for the tips',
    timestamp: '8m ago'
  },
  {
    id: '4',
    username: 'PlantParent2023',
    avatar: 'https://placehold.co/32x32/EF4444/ffffff?text=PP',
    text: 'Do you ship internationally?',
    timestamp: '12m ago'
  }
];

const App = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(0);
  const [showReferral, setShowReferral] = useState(false);
  const [fullScreenVideo, setFullScreenVideo] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [currentVideos, setCurrentVideos] = useState([]);
  const horizontalFlatListRef = useRef(null);
  const reelsRef = useRef(null);
  const bannerScrollRef = useRef(null);
  const autoScrollInterval = useRef(null);

  // Auto-scroll banner every 5 seconds
  useEffect(() => {
    if (activeCategory === 'All' && bannerScrollRef.current) {
      autoScrollInterval.current = setInterval(() => {
        const nextPage = (page + 1) % 3; // 3 banners total
        bannerScrollRef.current?.scrollTo({
          x: nextPage * width,
          animated: true
        });
        setPage(nextPage);
      }, 5000);
    }

    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
      }
    };
  }, [page, activeCategory]);

  // Clean up interval when component unmounts or category changes
  useEffect(() => {
    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
      }
    };
  }, [activeCategory]);

  const getFilteredVideos = (category) => {
    return videos.filter(video => category === 'All' || video.category === category);
  };

  const handleCategoryPress = (category, index) => {
    setActiveCategory(category);
    if (horizontalFlatListRef.current) {
      horizontalFlatListRef.current.scrollToIndex({ index, animated: true });
    }
  };

  const handleSearchPress = () => {
    // You will pass this function down as a prop to your main component
  };

  const handleGiftPress = () => {
    setShowReferral(true);
  };

  const handleBackPress = () => {
    setShowReferral(false);
  };

  const handleImagePress = (video) => {
    // Get all videos from current category for reels experience
    const filteredVideos = getFilteredVideos(activeCategory);
    const videoIndex = filteredVideos.findIndex(v => v.id === video.id);
    
    setCurrentVideos(filteredVideos);
    setCurrentVideoIndex(videoIndex);
    setFullScreenVideo(video);
    setIsLiked(false);
    setShowComments(false);
  };

  const handleFullScreenBack = () => {
    setFullScreenVideo(null);
    setCurrentVideos([]);
    setCurrentVideoIndex(0);
    setShowComments(false);
  };

  const handleLikePress = () => {
    setIsLiked(!isLiked);
  };

  const handleCommentsPress = () => {
    setShowComments(!showComments);
  };

  const handleSendComment = () => {
    if (commentText.trim()) {
      console.log('Sending comment:', commentText);
      setCommentText('');
    }
  };

  const onViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const index = viewableItems[0].index;
      setCurrentVideoIndex(index);
      setFullScreenVideo(currentVideos[index]);
      setIsLiked(false); // Reset like state for new video
    }
  };

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50
  };

  const renderReelsItem = ({ item }) => {
    return (
      <View style={styles.reelsItem}>
        {/* Background image for the full-screen view */}
        <Image source={item.image} style={styles.reelsImage} resizeMode="contain" />
        
        {/* Header with back button and user info */}
        <View style={styles.fullScreenHeader}>
          <TouchableOpacity style={styles.fullScreenBackButton} onPress={handleFullScreenBack}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.fullScreenUserInfo}>
            <Image source={{ uri: item.userAvatarUrl }} style={styles.fullScreenAvatar} />
            <Text style={styles.fullScreenUsername}>{item.user}</Text>
          </View>
          <TouchableOpacity style={styles.moreOptionsButton}>
            <Ionicons name="ellipsis-vertical" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Live badge */}
        {item.isLive && (
          <View style={styles.fullScreenLiveBadge}>
            <Text style={styles.liveIcon}>📹</Text>
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        )}

        {/* Right side actions */}
        <View style={styles.fullScreenActions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLikePress}>
            <Ionicons 
              name={isLiked ? "heart" : "heart-outline"} 
              size={32} 
              color={isLiked ? "#EF4444" : "#FFFFFF"} 
            />
            <Text style={styles.actionText}>{item.likes + (isLiked ? 1 : 0)}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleCommentsPress}>
            <Ionicons name="chatbubble-outline" size={32} color="#FFFFFF" />
            <Text style={styles.actionText}>{item.comments}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={32} color="#FFFFFF" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="bookmark-outline" size={32} color="#FFFFFF" />
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom info */}
        <View style={styles.fullScreenBottomInfo}>
          <Text style={styles.fullScreenTitle}>{item.title}</Text>
          <Text style={styles.fullScreenViewers}>👀 {item.viewers} viewers</Text>
        </View>
      </View>
    );
  };

  const renderFullScreenView = () => {
    if (!fullScreenVideo || currentVideos.length === 0) return null;

    return (
      <View style={styles.fullScreenContainer}>
        <FlatList
          ref={reelsRef}
          data={currentVideos}
          renderItem={renderReelsItem}
          keyExtractor={(item) => item.id}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          snapToInterval={height}
          snapToAlignment="start"
          decelerationRate="fast"
          initialScrollIndex={currentVideoIndex}
          getItemLayout={(data, index) => ({
            length: height,
            offset: height * index,
            index,
          })}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
        />

        {/* Comments Overlay */}
        {showComments && (
          <View style={styles.commentsOverlay}>
            <View style={styles.commentsContainer}>
              <View style={styles.commentsHeader}>
                <Text style={styles.commentsTitle}>Comments</Text>
                <TouchableOpacity onPress={() => setShowComments(false)}>
                  <Ionicons name="close" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.commentsList}>
                {mockComments.map((comment) => (
                  <View key={comment.id} style={styles.commentItem}>
                    <Image source={{ uri: comment.avatar }} style={styles.commentAvatar} />
                    <View style={styles.commentContent}>
                      <Text style={styles.commentUsername}>{comment.username}</Text>
                      <Text style={styles.commentText}>{comment.text}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
              
              <View style={styles.commentInput}>
                <TextInput
                  style={styles.commentTextInput}
                  placeholder="Add a comment..."
                  placeholderTextColor="#9CA3AF"
                  value={commentText}
                  onChangeText={setCommentText}
                  multiline
                />
                <TouchableOpacity style={styles.sendButton} onPress={handleSendComment}>
                  <Ionicons name="send" size={24} color="#10B981" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  const renderReferralScreen = () => {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.referralContainer}>
          {/* Header */}
          <View style={styles.referralHeader}>
            <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.referralTitle}>Referral</Text>
            <TouchableOpacity style={styles.historyButton}>
              <Ionicons name="card-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.referralContent}>
            {/* Friend Invite Banner */}
            <View style={styles.friendInviteBanner}>
              <View style={styles.inviteIconContainer}>
                <Text style={{ fontSize: 20 }}>👥</Text>
              </View>
              <Text style={styles.inviteText}>Did a friend invite you? Redeem here</Text>
              <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
            </View>

            {/* Recent Activity */}
            <View style={styles.recentActivity}>
              <View style={styles.activityItem}>
                <View style={[styles.userIcon, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.userInitial}>W</Text>
                </View>
                <Text style={styles.activityText}>@W***i got $127 credits</Text>
              </View>
              <View style={styles.activityItem}>
                <View style={[styles.userIcon, { backgroundColor: '#8B5CF6' }]}>
                  <Text style={styles.userInitial}>E</Text>
                </View>
                <Text style={styles.activityText}>@E***i got $119 credits</Text>
              </View>
            </View>

            {/* Main Illustration */}
            <View style={styles.illustrationContainer}>
              <View style={styles.illustration}>
                <Text style={styles.illustrationEmoji}>👩‍🌾</Text>
              </View>
              <View style={styles.contestBadge}>
                <Ionicons name="trophy" size={16} color="#FFD700" />
                <Text style={styles.contestText}>Referral Contest</Text>
              </View>
            </View>

            {/* Main Title */}
            <Text style={styles.mainTitle}>Invite Friends, Get up to $300</Text>

            {/* How it works */}
            <View style={styles.howItWorksContainer}>
              <Text style={styles.howItWorksText}>How it works</Text>
            </View>

            {/* Stats Section */}
            <View style={styles.statsSection}>
              <View style={styles.statsHeader}>
                <Text style={styles.myReferralText}>My referral</Text>
                <View style={styles.viewHistoryContainer}>
                  <Text style={styles.viewHistoryText}>View referral history</Text>
                  <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
                </View>
              </View>

              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>$0</Text>
                  <Text style={styles.statLabel}>Accumulated{'\n'}credits</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>0</Text>
                  <Text style={styles.statLabel}>Referrals{'\n'}complete</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>0</Text>
                  <Text style={styles.statLabel}>Referrals{'\n'}in process</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.shareLinkButton}>
                <Text style={styles.shareLinkText}>Share link</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.inviteContactsButton}>
                <Text style={styles.inviteContactsText}>Invite contacts</Text>
              </TouchableOpacity>
            </View>

            {/* Invite Code */}
            <View style={styles.inviteCodeContainer}>
              <Text style={styles.inviteCodeLabel}>Invite Code: gdpCPXXO</Text>
              <Text style={styles.copyText}>Copy</Text>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  };

  const renderVideoCards = (videosToRender) => {
    return (
      <ScrollView 
        style={{ flex: 1, backgroundColor: '#000000' }} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Live Video Cards Section */}
        <View style={styles.liveCardsRow}>
          {videosToRender.slice(0, 2).map((video) => (
            <View key={video.id} style={{ width: (width / 2) - 24, marginRight: 10 }}>
              <View style={styles.cardContainer}>
                <TouchableOpacity onPress={() => handleImagePress(video)}>
                  <Image source={video.image} style={styles.cardImage} />
                </TouchableOpacity>
                <View style={styles.cardOverlay}>
                  <View style={styles.badgesContainer}>
                    <View style={styles.liveBadge}>
                      <Text style={styles.liveIcon}>📹</Text>
                      <Text style={styles.liveText}>LIVE</Text>
                    </View>
                    <View style={styles.viewerBadge}>
                      <Text style={styles.viewerIcon}>👀</Text>
                      <Text style={styles.viewersText}>{video.viewers}</Text>
                    </View>
                  </View>
                  <View style={styles.titleContainer}>
                    <Text style={styles.cardTitle}>{video.title}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardUserContainer}>
                <View style={styles.cardUser}>
                  <Image source={{ uri: video.userAvatarUrl }} style={styles.userAvatar} />
                  <Text style={styles.cardUserName}>{video.user}</Text>
                  <Text style={styles.moreIcon}>⋯</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Horizontal Scrolling Banners */}
        {activeCategory === 'All' && (
          <ScrollView
            ref={bannerScrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={e => {
              const x = e.nativeEvent.contentOffset.x;
              const index = Math.round(x / width);
              setPage(index);
            }}
            scrollEventThrottle={16}
            nestedScrollEnabled={true}
            directionalLockEnabled={true}
            onScrollBeginDrag={() => {
              // Clear auto-scroll when user starts dragging
              if (autoScrollInterval.current) {
                clearInterval(autoScrollInterval.current);
                autoScrollInterval.current = null;
              }
            }}
            onMomentumScrollEnd={() => {
              // Restart auto-scroll after user stops dragging
              if (activeCategory === 'All') {
                const interval = setInterval(() => {
                  setPage(prevPage => {
                    const nextPage = (prevPage + 1) % 3;
                    if (bannerScrollRef.current) {
                      bannerScrollRef.current.scrollTo({
                        x: nextPage * width,
                        animated: true
                      });
                    }
                    return nextPage;
                  });
                }, 5000);
                autoScrollInterval.current = interval;
              }
            }}
          >
            <View style={styles.flashSaleBanner}>
              <Text style={styles.saleIcon}>🏷️</Text>
              <View style={styles.flashSaleContent}>
                <Text style={styles.flashSaleTitle}>24h Flashsale    10% off</Text>
                <Text style={styles.flashSaleSubtitle}>Don't Blink, Big Deals!</Text>
              </View>
            </View>
            <View style={styles.flashSaleBanner1}>
              <Text style={styles.saleIcon}>🏷️</Text>
              <View style={styles.flashSaleContent}>
                <Text style={styles.flashSaleTitle}>24h Flashsale    10% off</Text>
                <Text style={styles.flashSaleSubtitle}>Don't Blink, Big Deals!</Text>
              </View>
            </View>
            <View style={styles.flashSaleBanner2}>
              <Text style={styles.saleIcon}>🏷️</Text>
              <View style={styles.flashSaleContent}>
                <Text style={styles.flashSaleTitle}>24h Flashsale    10% off</Text>
                <Text style={styles.flashSaleSubtitle}>Don't Blink, Big Deals!</Text>
              </View>
            </View>
          </ScrollView>
        )}

        {activeCategory === 'All' && (
          <View style={styles.pageIndicators}>
            {[0, 1, 2].map(i => (
              <View
                key={i}
                style={[
                  styles.indicator,
                  page === i && styles.activeIndicator
                ]}
              />
            ))}
          </View>
        )}

        {/* Bottom Live Cards Section */}
        <View style={styles.verticalGrid}>
          {videosToRender.slice(2).map((video) => (
            <View key={video.id} style={styles.verticalCard}>
              <View style={styles.cardContainer}>
                <TouchableOpacity onPress={() => handleImagePress(video)}>
                  <Image source={video.image} style={styles.cardImage} />
                </TouchableOpacity>
                <View style={styles.cardOverlay}>
                  <View style={styles.badgesContainer}>
                    <View style={styles.liveBadge}>
                      <Text style={styles.liveIcon}>📹</Text>
                      <Text style={styles.liveText}>LIVE</Text>
                    </View>
                    <View style={styles.viewerBadge}>
                      <Text style={styles.viewerIcon}>👀</Text>
                      <Text style={styles.viewersText}>{video.viewers}</Text>
                    </View>
                  </View>
                  <View style={styles.titleContainer}>
                    <Text style={styles.cardTitle}>{video.title}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardUserContainer}>
                <View style={styles.cardUser}>
                  <Image source={{ uri: video.userAvatarUrl }} style={styles.userAvatar} />
                  <Text style={styles.cardUserName}>{video.user}</Text>
                  <Text style={styles.moreIcon}>⋯</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  };

  // If showing full screen video, render it instead
  if (fullScreenVideo) {
    return renderFullScreenView();
  }

  // If showing referral screen, render it instead
  if (showReferral) {
    return renderReferralScreen();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Search Bar with Gift Icon */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
            <Text style={styles.searchIcon}></Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search Palmstreet"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <TouchableOpacity style={styles.giftButton} onPress={handleGiftPress}>
            <Ionicons name="gift-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Category Filter */}
        <View style={styles.categorySection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryContent}
          >
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.categoryButton, activeCategory === category.value && styles.activeCategory]}
                onPress={() => handleCategoryPress(category.value, index)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={[styles.categoryText, activeCategory === category.value && styles.activeCategoryText]}>{category.name}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.categoryButton}>
              <Ionicons name="ellipsis-horizontal" size={16} color="#D1D5DB" />
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Main Content with Horizontal Paging */}
        <FlatList
          ref={horizontalFlatListRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={categories}
          renderItem={({ item }) => (
            <View style={{ width: width }}>
              {renderVideoCards(getFilteredVideos(item.value))}
            </View>
          )}
          keyExtractor={item => item.value}
          onMomentumScrollEnd={e => {
            const index = Math.floor(e.nativeEvent.contentOffset.x / width);
            setActiveCategory(categories[index].value);
          }}
        />

        {/* Fixed Benefits Container */}
        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>Get new user benefits</Text>
          <TouchableOpacity style={styles.signUpButton}>
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* Sticky Plus Button */}
        <TouchableOpacity style={styles.plusButton}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    marginTop: 25,
    backgroundColor: '#000000',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 44,
  },
  giftButton: {
    marginLeft: 12,
    padding: 8,
    backgroundColor: '#374151',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
    color: '#9CA3AF',
  },
  searchInput: {
    flex: 1,
    color: '#9CA3AF',
    fontSize: 16,
    height: 44,
  },
  categorySection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#000000',
  },
  categoryContent: {
    paddingHorizontal: 4,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 4,
    minHeight: 36,
  },
  activeCategory: {
    backgroundColor: '#FFFFFF',
  },
  categoryIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  categoryText: {
    color: '#D1D5DB',
    fontWeight: '600',
    fontSize: 13,
  },
  activeCategoryText: {
    color: '#000000',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#000000',
  },
  liveCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    marginRight: 10
  },
  cardContainer: {
    width: (width / 2) - 24,
    height: 290,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 10,
    backgroundColor: '#1F2937',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#374151',
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  badgesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  liveIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  viewerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewerIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  viewersText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  titleContainer: {
    // This view can be used for extra styling on the title if needed
  },
  cardTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    lineHeight: 18,
    // textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  cardUserContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  cardUser: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  userAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  cardUserName: {
    color: '#D1D5DB',
    fontSize: 12,
    flex: 1,
  },
  moreIcon: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  plusButton: {
    position: 'absolute',
    right: 8,
    bottom: 60, // Moved up to make room for benefits container
    backgroundColor: '#10B981',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2, // Higher z-index than benefits container
  },
  plusText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bannerScroll: {
    paddingBottom: 16,
  },
  bannerContent: {
    paddingHorizontal: 16,
  },
  rareFindBanner: {
    backgroundColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: width * 0.6,
  },
  rareFindTitle: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  rareFindSubtitle: {
    color: '#374151',
    fontSize: 14,
  },
  flashSaleBanner: {
    backgroundColor: '#059669',
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    marginLeft: 5,
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.9,
  },
  flashSaleBanner1: {
    backgroundColor: '#c589b8ff',
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.9,
  },
  flashSaleBanner2: {
    backgroundColor: '#66c2a5ff',
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.9,
  },
  saleIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  flashSaleContent: {
    flex: 1,
  },
  flashSaleTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  flashSaleSubtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.9,
  },
  pageIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 6
   
  },
  activeIndicator: {
    width: 16,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF'

  },
  // Fixed Benefits Container - Now positioned absolutely like the plus button
  benefitsContainer: {
    position: 'absolute',
    bottom: 5, // Positioned above potential tab bar
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  benefitsTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  signUpButton: {
    backgroundColor: '#10B981',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  signUpText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  // Full-screen styles
  fullScreenContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelsItem: {
    width: width,
    height: height,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  reelsImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  fullScreenHeader: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  fullScreenBackButton: {
    padding: 8,
    zIndex: 10,
  },
  fullScreenUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 16,
  },
  fullScreenAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  fullScreenUsername: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  moreOptionsButton: {
    padding: 8,
  },
  fullScreenLiveBadge: {
    position: 'absolute',
    top: 90,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 10,
  },
  fullScreenActions: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    alignItems: 'center',
    zIndex: 10,
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  fullScreenBottomInfo: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 120,
    zIndex: 10,
  },
  fullScreenTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
  },
  fullScreenViewers: {
    color: '#D1D5DB',
    fontSize: 14,
  },
  // Comments overlay styles
  commentsOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    zIndex: 20,
    justifyContent: 'flex-end',
  },
  commentsContainer: {
    backgroundColor: '#1F2937',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    padding: 16,
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  commentsTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  commentsList: {
    flex: 1,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  commentText: {
    color: '#D1D5DB',
    fontSize: 14,
    marginTop: 2,
  },
  commentInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 25,
    paddingHorizontal: 12,
    marginTop: 10,
  },
  commentTextInput: {
    flex: 1,
    color: '#FFFFFF',
    paddingVertical: 10,
  },
  sendButton: {
    padding: 8,
  },
  // Referral screen styles
  referralContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  referralHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  referralTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historyButton: {
    padding: 8,
  },
  referralContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  friendInviteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
  },
  inviteIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  inviteText: {
    flex: 1,
    color: '#D1D5DB',
  },
  recentActivity: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  userInitial: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activityText: {
    color: '#D1D5DB',
    fontSize: 12,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: 20,
    position: 'relative',
  },
  illustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationEmoji: {
    fontSize: 60,
  },
  contestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD700',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    position: 'absolute',
    bottom: -10,
  },
  contestText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  mainTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  howItWorksContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  howItWorksText: {
    color: '#9CA3AF',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  statsSection: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  myReferralText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewHistoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewHistoryText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  shareLinkButton: {
    backgroundColor: '#10B981',
    borderRadius: 30,
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    marginRight: 8,
  },
  shareLinkText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  inviteContactsButton: {
    backgroundColor: '#374151',
    borderRadius: 30,
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    marginLeft: 8,
  },
  inviteContactsText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  inviteCodeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  inviteCodeLabel: {
    color: '#D1D5DB',
    fontWeight: '600',
  },
  copyText: {
    color: '#10B981',
    fontWeight: 'bold',
  },
  verticalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  verticalCard: {
    width: (width / 2) - 24,
    marginBottom: 16,
  }
});

export default App;
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VelaColors } from '@/constants/theme';

export default function ChatsScreen() {
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.brandHeader}>
          <View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View>
          <Text style={styles.wordmark}>Vela</Text>
          <Pressable onPress={() => setSearchOpen(v => !v)} style={styles.searchButton}><Text style={styles.searchGlyph}>⌕</Text></Pressable>
        </View>
        <View style={styles.titleRow}>
          <View><Text style={styles.eyebrow}>ТВОИ СВЯЗИ</Text><Text style={styles.title}>Чаты</Text></View>
          <Text style={styles.totalLabel}>0 диалогов</Text>
        </View>
        {searchOpen ? <TextInput value={search} onChangeText={setSearch} placeholder="Поиск по диалогам" placeholderTextColor={VelaColors.textMuted} style={styles.searchInput} autoFocus /> : null}
        <View style={styles.matchesCard}>
          <View style={styles.sectionHeader}>
            <View><Text style={styles.sectionTitle}>Совпадения</Text><Text style={styles.sectionCaption}>Взаимная симпатия начинается здесь</Text></View>
            <Text style={styles.countPill}>0</Text>
          </View>
          <View style={styles.matchesEmpty}>
            <View style={styles.matchOrb}><Text style={styles.matchHeart}>♡</Text><Text style={styles.orbSpark}>✦</Text></View>
            <Text style={styles.matchesTitle}>Пока нет совпадений</Text>
            <Text style={styles.matchesText}>Когда симпатия будет взаимной, новые знакомства появятся здесь.</Text>
          </View>
        </View>
        <View style={styles.conversationsHeader}>
          <View><Text style={styles.sectionTitle}>Сообщения</Text><Text style={styles.sectionCaption}>Ваши разговоры, в одном месте</Text></View>
          <Text style={styles.countText}>0</Text>
        </View>
        <View style={styles.dialogsCard}>
          <View style={styles.emptyArtwork}><View style={styles.orbitOuter} /><View style={styles.orbitInner} /><Text style={styles.emptyHeart}>✉</Text><Text style={styles.sparkle}>✧</Text></View>
          <Text style={styles.emptyTitle}>{search.trim() ? 'Ничего не найдено' : 'Здесь начнутся ваши истории'}</Text>
          <Text style={styles.emptyText}>{search.trim() ? 'Попробуй изменить запрос.' : 'Совпадите с кем-то в ленте, и первый диалог появится здесь.'}</Text>
        </View>
        <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea:{flex:1,backgroundColor:VelaColors.background}, content:{paddingHorizontal:20,paddingTop:8,paddingBottom:34,gap:20},
  brandHeader:{flexDirection:'row',alignItems:'center',justifyContent:'center',minHeight:42},
  brandMark:{width:30,height:30,borderRadius:11,backgroundColor:'rgba(200,164,255,0.14)',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',alignItems:'center',justifyContent:'center',marginRight:8},
  brandGlyph:{color:VelaColors.peach,fontSize:17,fontWeight:'800'},wordmark:{color:VelaColors.text,fontSize:23,fontWeight:'700',letterSpacing:-0.7},
  searchButton:{position:'absolute',right:0,width:42,height:42,borderRadius:21,backgroundColor:VelaColors.surfaceRaised,borderWidth:1,borderColor:VelaColors.border,alignItems:'center',justifyContent:'center'},
  searchGlyph:{color:VelaColors.text,fontSize:29,lineHeight:34},titleRow:{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',marginTop:5},
  eyebrow:{color:VelaColors.peach,fontSize:10,fontWeight:'800',letterSpacing:2,marginBottom:6},title:{color:VelaColors.text,fontSize:34,fontWeight:'800',letterSpacing:-1},
  totalLabel:{color:VelaColors.textMuted,fontSize:11,paddingBottom:6},searchInput:{minHeight:48,borderRadius:16,borderWidth:1,borderColor:VelaColors.border,backgroundColor:VelaColors.surface,color:VelaColors.text,paddingHorizontal:15,fontSize:13},
  matchesCard:{borderRadius:25,padding:18,backgroundColor:'rgba(255,255,255,0.055)',borderWidth:1,borderColor:'rgba(200,164,255,0.22)',gap:18,overflow:'hidden'},
  sectionHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},sectionTitle:{color:VelaColors.text,fontSize:17,fontWeight:'800',letterSpacing:-0.3},
  sectionCaption:{color:VelaColors.textMuted,fontSize:11,marginTop:5},countPill:{color:VelaColors.peach,fontSize:11,fontWeight:'800',backgroundColor:'rgba(255,177,153,0.12)',paddingHorizontal:11,paddingVertical:6,borderRadius:14},
  matchesEmpty:{alignItems:'center',paddingVertical:13,paddingHorizontal:12},matchOrb:{width:76,height:76,borderRadius:38,backgroundColor:'rgba(200,164,255,0.10)',borderWidth:1,borderColor:'rgba(200,164,255,0.32)',alignItems:'center',justifyContent:'center',marginBottom:15},
  matchHeart:{color:VelaColors.peach,fontSize:38,lineHeight:44},orbSpark:{position:'absolute',right:2,top:4,color:VelaColors.lavender,fontSize:17},
  matchesTitle:{color:VelaColors.text,fontSize:14,fontWeight:'700',textAlign:'center',marginBottom:6},matchesText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:17,textAlign:'center',maxWidth:260},
  conversationsHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:3},countText:{color:VelaColors.textMuted,fontSize:12},
  dialogsCard:{minHeight:260,borderRadius:25,backgroundColor:'rgba(255,255,255,0.035)',borderWidth:1,borderColor:VelaColors.border,alignItems:'center',justifyContent:'center',padding:25},
  emptyArtwork:{width:112,height:112,alignItems:'center',justifyContent:'center',marginBottom:15},orbitOuter:{position:'absolute',width:106,height:106,borderRadius:53,borderWidth:1,borderColor:'rgba(200,164,255,0.35)',backgroundColor:'rgba(200,164,255,0.045)'},
  orbitInner:{position:'absolute',width:76,height:76,borderRadius:38,borderWidth:1,borderColor:'rgba(255,177,153,0.25)'},emptyHeart:{color:VelaColors.lavender,fontSize:37},
  sparkle:{position:'absolute',right:1,top:8,color:VelaColors.peach,fontSize:22},emptyTitle:{color:VelaColors.text,fontSize:17,fontWeight:'800',textAlign:'center',marginBottom:7},
  emptyText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:18,textAlign:'center'},footer:{color:VelaColors.textMuted,fontSize:9,fontWeight:'700',letterSpacing:1.1,textAlign:'center',marginTop:4},
});
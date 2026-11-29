import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VelaColors } from '@/constants/theme';

export default function ChatsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View pointerEvents="none" style={styles.ambientGlow} />
        <View style={styles.brandHeader}>
          <View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View>
          <Text style={styles.wordmark}>Vela</Text>
        </View>
        <View style={styles.titleRow}>
          <View><Text style={styles.eyebrow}>ТВОИ СВЯЗИ</Text><Text style={styles.title}>Чаты</Text></View>
          <Text style={styles.totalLabel}>0 диалогов</Text>
        </View>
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
          <Text style={styles.emptyTitle}>Здесь начнутся ваши истории</Text>
          <Text style={styles.emptyText}>Совпадите с кем-то в ленте, и первый диалог появится здесь.</Text>
        </View>
        <Text style={styles.footer}>VELA · НАСТОЯЩИЕ ЛЮДИ. НАСТОЯЩИЕ СВЯЗИ.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea:{flex:1,backgroundColor:VelaColors.background}, content:{paddingHorizontal:20,paddingTop:12,paddingBottom:40,gap:22,position:'relative'},
  ambientGlow:{position:'absolute',top:110,right:-95,width:260,height:260,borderRadius:130,backgroundColor:'rgba(200,164,255,0.075)'},
  brandHeader:{flexDirection:'row',alignItems:'center',justifyContent:'flex-start',minHeight:48,paddingHorizontal:2,marginBottom:5},
  brandMark:{width:30,height:30,borderRadius:11,backgroundColor:'rgba(200,164,255,0.14)',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',alignItems:'center',justifyContent:'center',marginRight:8},
  brandGlyph:{color:VelaColors.peach,fontSize:17,fontWeight:'800'},wordmark:{color:VelaColors.text,fontSize:23,fontWeight:'700',letterSpacing:-0.7},
titleRow:{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',marginTop:5},
  eyebrow:{color:VelaColors.peach,fontSize:10,fontWeight:'800',letterSpacing:2,marginBottom:6},title:{color:VelaColors.text,fontSize:39,fontWeight:'800',letterSpacing:-1.4},
  totalLabel:{color:VelaColors.textMuted,fontSize:11,paddingBottom:6},
  matchesCard:{borderRadius:30,padding:22,backgroundColor:'#2A1B3B',borderWidth:1,borderColor:'rgba(200,164,255,0.22)',gap:18,overflow:'hidden'},
  sectionHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},sectionTitle:{color:VelaColors.text,fontSize:17,fontWeight:'800',letterSpacing:-0.3},
  sectionCaption:{color:VelaColors.textMuted,fontSize:11,marginTop:5},countPill:{color:VelaColors.peach,fontSize:11,fontWeight:'800',backgroundColor:'rgba(255,177,153,0.12)',paddingHorizontal:11,paddingVertical:6,borderRadius:14},
  matchesEmpty:{alignItems:'center',paddingVertical:13,paddingHorizontal:12},matchOrb:{width:76,height:76,borderRadius:38,backgroundColor:'rgba(200,164,255,0.10)',borderWidth:1,borderColor:'rgba(200,164,255,0.32)',alignItems:'center',justifyContent:'center',marginBottom:15},
  matchHeart:{color:VelaColors.peach,fontSize:38,lineHeight:44},orbSpark:{position:'absolute',right:2,top:4,color:VelaColors.lavender,fontSize:17},
  matchesTitle:{color:VelaColors.text,fontSize:14,fontWeight:'700',textAlign:'center',marginBottom:6},matchesText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:17,textAlign:'center',maxWidth:260},
  conversationsHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:3},countText:{color:VelaColors.textMuted,fontSize:12},
  dialogsCard:{minHeight:290,borderRadius:30,backgroundColor:'#21172F',borderWidth:1,borderColor:VelaColors.border,alignItems:'center',justifyContent:'center',padding:25},
  emptyArtwork:{width:112,height:112,alignItems:'center',justifyContent:'center',marginBottom:15},orbitOuter:{position:'absolute',width:106,height:106,borderRadius:53,borderWidth:1,borderColor:'rgba(200,164,255,0.35)',backgroundColor:'rgba(200,164,255,0.045)'},
  orbitInner:{position:'absolute',width:76,height:76,borderRadius:38,borderWidth:1,borderColor:'rgba(255,177,153,0.25)'},emptyHeart:{color:VelaColors.lavender,fontSize:37},
  sparkle:{position:'absolute',right:1,top:8,color:VelaColors.peach,fontSize:22},emptyTitle:{color:VelaColors.text,fontSize:17,fontWeight:'800',textAlign:'center',marginBottom:7},
  emptyText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:18,textAlign:'center'},footer:{color:VelaColors.textMuted,fontSize:9,fontWeight:'700',letterSpacing:1.1,textAlign:'center',marginTop:4},
});
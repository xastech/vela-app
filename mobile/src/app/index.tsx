import { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, PanResponder, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VelaColors } from '@/constants/theme';
import { loadProfile } from '@/lib/profile-storage';
import type { VelaProfileDraft } from '@/components/profile-onboarding';

const BODY_TYPES = ['Стройное', 'Спортивное', 'Среднее', 'Крупное'];
const WORLDVIEWS = ['Ислам', 'Христианство', 'Иудаизм', 'Буддизм', 'Индуизм', 'Другая религия'];
const SEARCH_GENDERS = ['Мужчин', 'Женщин', 'Всех'];
const INTENTIONS = ['❤️ Серьёзные отношения', '🤝 Новые знакомства', '✨ Лёгкие свидания'];

export default function DiscoveryScreen() {
  const [profile,setProfile]=useState<VelaProfileDraft|null>(null);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [radiusOpen,setRadiusOpen]=useState(false);
  const [searchGender,setSearchGender]=useState('Всех');
  const [intention,setIntention]=useState<string[]>([]);
  const [minAge,setMinAge]=useState(20),[maxAge,setMaxAge]=useState(35);
  const [ageAny,setAgeAny]=useState(false);
  const [minHeight,setMinHeight]=useState(155),[maxHeight,setMaxHeight]=useState(195);
  const [heightAny,setHeightAny]=useState(true);
  const [distance,setDistance]=useState(25);
  const [bodyType,setBodyType]=useState<string[]>([]);
  const [bodyAny,setBodyAny]=useState(true);
  const [worldview,setWorldview]=useState('');

  useEffect(()=>{let active=true;loadProfile().then(v=>{if(active)setProfile(v)}).catch(()=>{if(active)setProfile(null)});return()=>{active=false}},[]);
  const dismissResponder=useMemo(()=>PanResponder.create({
    onStartShouldSetPanResponder:()=>false,
    onMoveShouldSetPanResponder:(_,gesture)=>gesture.dy>10&&Math.abs(gesture.dy)>Math.abs(gesture.dx),
    onPanResponderRelease:(_,gesture)=>{if(gesture.dy>65){setFiltersOpen(false);setRadiusOpen(false);}},
  }),[]);
  const toggleLimited=(value:string,current:string[],setter:(next:string[])=>void,limit:number)=>{if(current.includes(value)){setter(current.filter(v=>v!==value));return;}if(current.length<limit)setter([...current,value]);};
  const toggleIntention=(value:string)=>toggleLimited(value,intention,setIntention,3);
  const reset=()=>{setSearchGender('Всех');setIntention([]);setMinAge(20);setMaxAge(35);setAgeAny(false);setMinHeight(155);setMaxHeight(195);setHeightAny(true);setDistance(25);setBodyType([]);setBodyAny(true);setWorldview('')};
  return <SafeAreaView style={styles.safeArea} edges={['top','left','right']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.header}><View style={styles.brandRow}><View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View><Text style={styles.wordmark}>Vela</Text></View><Pressable onPress={()=>setFiltersOpen(v=>!v)} style={[styles.filterButton,filtersOpen&&styles.filterButtonActive]}><Text style={styles.filterGlyph}>☷</Text></Pressable></View>
    <View style={styles.intro}><Text style={styles.eyebrow}>ТВОЙ ПОДБОР</Text><Text style={styles.title}>Ближе к тем,{"\n"}с кем совпадаешь.</Text><Text style={styles.subtitle}>Меньше случайности. Больше настоящих встреч.</Text></View>
    <Modal visible={filtersOpen} animationType="slide" presentationStyle="fullScreen" onRequestClose={()=>{setFiltersOpen(false);setRadiusOpen(false)}}>
      <SafeAreaView style={styles.filterScreen} edges={['top','left','right','bottom']}>
        <View {...dismissResponder.panHandlers} style={styles.sheetHeader}>
          <Pressable onPress={()=>radiusOpen?setRadiusOpen(false):setFiltersOpen(false)} style={styles.sheetBack}><Text style={styles.sheetBackText}>{radiusOpen?'‹':'×'}</Text></Pressable>
          <View style={styles.sheetHeading}><Text style={styles.sheetEyebrow}>VELA · ПОДБОР</Text><Text style={styles.sheetTitle}>{radiusOpen?'Радиус поиска':'Фильтры'}</Text></View>
          <Pressable onPress={reset}><Text style={styles.resetText}>Сбросить</Text></Pressable>
        </View>
        {radiusOpen ? <View style={styles.radiusPage}>
          <Text style={styles.sectionPrompt}>На каком расстоянии искать?</Text>
          <Text style={styles.radiusValue}>{distance} км</Text>
          <View style={styles.radiusOptions}>{[5,10,25,50,100,200].map(v=><FilterChip key={v} label={v+' км'} active={distance===v} onPress={()=>setDistance(v)}/>)}</View>
          <Text style={styles.hint}>Радиус отсчитывается от твоего местоположения.</Text>
        </View> : <ScrollView contentContainerStyle={styles.sheetContent} showsVerticalScrollIndicator={false}>
          <View style={styles.filterSection}><Text style={styles.sectionPrompt}>Кого ищем?</Text><View style={styles.chips}>{SEARCH_GENDERS.map(v=><FilterChip key={v} label={v} active={searchGender===v} onPress={()=>setSearchGender(v)}/>)}</View></View>
          <View style={styles.filterSection}><Text style={styles.sectionPrompt}>Цель знакомства</Text><Text style={styles.hint}>Выбери подходящее или ничего не отмечай.</Text><View style={styles.chips}>{INTENTIONS.map(v=><FilterChip key={v} label={v} active={intention.includes(v)} onPress={()=>toggleIntention(v)}/>)}</View></View>
          <View style={styles.filterSection}>
            <View style={styles.sectionHeading}><Text style={styles.sectionPrompt}>Возраст</Text><Text style={styles.filterValue}>{ageAny?'Любой':`${minAge}–${maxAge} лет`}</Text></View>
            <RangeSlider label="" min={18} max={80} lower={minAge} upper={maxAge} unit="лет" onChange={(a,b)=>{setMinAge(a);setMaxAge(b);setAgeAny(false)}}/>
            <Pressable onPress={()=>setAgeAny(v=>!v)} style={styles.anyRow}><View style={[styles.checkMark,ageAny&&styles.checkMarkActive]}>{ageAny?<Text style={styles.checkText}>✓</Text>:null}</View><Text style={styles.anyText}>Возраст не важен</Text></Pressable>
          </View>
          <View style={styles.filterSection}><Text style={styles.sectionPrompt}>Радиус поиска</Text><Pressable onPress={()=>setRadiusOpen(true)} style={styles.radiusButton}><Text style={styles.radiusButtonText}>До {distance} км</Text><Text style={styles.radiusChevron}>›</Text></Pressable></View>
          <View style={styles.filterSection}>
            <View style={styles.sectionHeading}><Text style={styles.sectionPrompt}>Рост</Text><Text style={styles.filterValue}>{heightAny?'Любой':`${minHeight}–${maxHeight} см`}</Text></View>
            <RangeSlider label="" min={140} max={220} lower={minHeight} upper={maxHeight} unit="см" onChange={(a,b)=>{setMinHeight(a);setMaxHeight(b);setHeightAny(false)}}/>
            <Pressable onPress={()=>setHeightAny(v=>!v)} style={styles.anyRow}><View style={[styles.checkMark,heightAny&&styles.checkMarkActive]}>{heightAny?<Text style={styles.checkText}>✓</Text>:null}</View><Text style={styles.anyText}>Рост не важен</Text></Pressable>
          </View>
          <View style={styles.filterSection}>
            <View style={styles.sectionHeading}><Text style={styles.sectionPrompt}>Телосложение</Text><Text style={styles.filterValue}>{bodyAny?'Любое':`${bodyType.length} выбрано`}</Text></View>
            <View style={styles.chips}>{BODY_TYPES.map(v=><FilterChip key={v} label={v} active={!bodyAny&&bodyType.includes(v)} onPress={()=>{setBodyAny(false);toggleLimited(v,bodyType,setBodyType,2)}}/>)}</View>
            <Pressable onPress={()=>setBodyAny(v=>!v)} style={styles.anyRow}><View style={[styles.checkMark,bodyAny&&styles.checkMarkActive]}>{bodyAny?<Text style={styles.checkText}>✓</Text>:null}</View><Text style={styles.anyText}>Телосложение не важно</Text></Pressable>
          </View>
          <View style={styles.filterSection}><Text style={styles.sectionPrompt}>Мировоззрение</Text><Text style={styles.hint}>Выбери один вариант или оставь без фильтра.</Text><View style={styles.chips}>{WORLDVIEWS.map(v=><FilterChip key={v} label={v} active={worldview===v} onPress={()=>setWorldview(current=>current===v?'':v)}/>)}</View></View>
          <Text style={styles.footnote}>Пока настройки сохраняются в этом сеансе и не влияют на серверную ленту.</Text>
        </ScrollView>}
        <View style={styles.applyBar}><Pressable onPress={()=>{if(radiusOpen){setRadiusOpen(false);return;}setFiltersOpen(false)}} style={styles.applyButton}><Text style={styles.applyButtonText}>{radiusOpen?'Готово':'Применить фильтры'}</Text></Pressable></View>
      </SafeAreaView>
    </Modal>
    <View style={styles.discoveryCard}><View style={styles.glowLarge}/><View style={styles.glowSmall}/><View style={styles.cardTop}><View style={styles.liveDot}/><Text style={styles.cardEyebrow}>VELA · НАСТОЯЩИЕ ЛЮДИ</Text></View>
      <View style={styles.artwork}><View style={styles.outerRing}><View style={styles.innerRing}><Text style={styles.heart}>♡</Text></View></View><Text style={styles.sparkleTop}>✦</Text><Text style={styles.sparkleBottom}>✧</Text></View>
      <Text style={styles.cardTitle}>{profile?'Твоя история начинается':'Сначала расскажи о себе'}</Text><Text style={styles.cardDescription}>{profile?'Анкета сохранена на устройстве. Реальные анкеты появятся после подключения серверной ленты.':'Создай профиль, добавь фотографии и расскажи, кого хочешь встретить. После этого подготовим твою ленту.'}</Text>
      <View style={styles.cardDivider}/><View style={styles.trustRow}><Text style={styles.shield}>◇</Text><View style={styles.trustCopy}><Text style={styles.trustTitle}>Сначала доверие</Text><Text style={styles.trustText}>В подбор попадут только пользователи, прошедшие обязательную проверку.</Text></View></View>
    </View>
  </ScrollView></SafeAreaView>;
}
function FilterChip({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}){return <Pressable onPress={onPress} style={[styles.chip,active&&styles.chipActive]}><Text style={[styles.chipText,active&&styles.chipTextActive]}>{label}</Text></Pressable>}
function RangeSlider({label,min,max,lower,upper,unit,onChange}:{label:string;min:number;max:number;lower:number;upper:number;unit:string;onChange:(a:number,b:number)=>void}){
 const [width,setWidth]=useState(1);
 const values=useRef({lower,upper,onChange,min,max,width});
 const drag=useRef({startX:0,startLower:lower,startUpper:upper,active:'lower' as 'lower'|'upper'});
 values.current={lower,upper,onChange,min,max,width};
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>false,
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dx)>Math.abs(g.dy)&&Math.abs(g.dx)>2,
  onPanResponderGrant:(event)=>{
   const v=values.current;
   const x=event.nativeEvent.locationX;
   const lowX=(v.lower-v.min)/(v.max-v.min)*v.width;
   const highX=(v.upper-v.min)/(v.max-v.min)*v.width;
   drag.current={startX:x,startLower:v.lower,startUpper:v.upper,active:Math.abs(x-lowX)<=Math.abs(x-highX)?'lower':'upper'};
  },
  onPanResponderMove:(_,g)=>{
   const v=values.current;
   const delta=Math.round(g.dx/Math.max(1,v.width)*(v.max-v.min));
   if(drag.current.active==='lower'){
    const next=Math.max(v.min,Math.min(drag.current.startUpper-1,drag.current.startLower+delta));
    v.onChange(next,drag.current.startUpper);
   }else{
    const next=Math.min(v.max,Math.max(drag.current.startLower+1,drag.current.startUpper+delta));
    v.onChange(drag.current.startLower,next);
   }
  },
  onPanResponderTerminationRequest:()=>false,
  onShouldBlockNativeResponder:()=>true,
 }),[]);
 const left=(lower-min)/(max-min)*100,right=(upper-min)/(max-min)*100;
 return <View style={styles.rangeBlock}>
  <View style={styles.rangeHeading}><Text style={styles.filterLabel}>{label}</Text><Text style={styles.filterValue}>{lower}–{upper} {unit}</Text></View>
  <View {...responder.panHandlers} onLayout={e=>setWidth(Math.max(1,e.nativeEvent.layout.width))} style={styles.track}>
   <View pointerEvents="none" style={styles.trackBase}/>
   <View pointerEvents="none" style={[styles.trackActive,{left:`${left}%`,width:`${right-left}%`}]}/>
   <View pointerEvents="none" style={[styles.thumb,{left:`${left}%`,marginLeft:-12}]}/>
   <View pointerEvents="none" style={[styles.thumb,{left:`${right}%`,marginLeft:-12}]}/>
  </View>
  <View style={styles.rangeEnds}><Text style={styles.hint}>{min}</Text><Text style={styles.hint}>{max} {unit}</Text></View>
 </View>;
}
const styles=StyleSheet.create({
 safeArea:{flex:1,backgroundColor:VelaColors.background},content:{paddingHorizontal:20,paddingTop:8,paddingBottom:34,gap:20},header:{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 brandRow:{flexDirection:'row',alignItems:'center',gap:9},brandMark:{width:32,height:32,borderRadius:12,backgroundColor:'rgba(200,164,255,0.14)',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',alignItems:'center',justifyContent:'center'},brandGlyph:{color:VelaColors.peach,fontSize:18,fontWeight:'800'},wordmark:{color:VelaColors.text,fontSize:23,fontWeight:'700',letterSpacing:-0.7},
 filterButton:{width:44,height:44,borderRadius:16,backgroundColor:VelaColors.surfaceRaised,borderWidth:1,borderColor:VelaColors.border,alignItems:'center',justifyContent:'center'},filterButtonActive:{backgroundColor:VelaColors.peach},filterGlyph:{color:VelaColors.text,fontSize:23},
 intro:{gap:9,paddingTop:6},eyebrow:{color:VelaColors.peach,fontSize:10,fontWeight:'800',letterSpacing:2},title:{color:VelaColors.text,fontSize:34,lineHeight:40,fontWeight:'800',letterSpacing:-1.1},subtitle:{color:VelaColors.textSecondary,fontSize:13,lineHeight:20},
 filterPanel:{borderRadius:28,padding:20,backgroundColor:'#24182F',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',gap:17},filterTitleRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},panelTitle:{color:VelaColors.text,fontSize:19,fontWeight:'800'},panelSubtitle:{color:VelaColors.textMuted,fontSize:11,marginTop:4},resetText:{color:VelaColors.peach,fontSize:11,fontWeight:'800'},
 filterLabel:{color:VelaColors.text,fontSize:12,fontWeight:'800'},filterValue:{color:VelaColors.peach,fontSize:12,fontWeight:'800'},rangeBlock:{gap:8},rangeHeading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},track:{height:44,justifyContent:'center',marginHorizontal:12,paddingHorizontal:0},trackBase:{position:'absolute',left:0,right:0,height:4,borderRadius:3,backgroundColor:'rgba(255,255,255,0.14)'},trackActive:{position:'absolute',height:4,borderRadius:3,backgroundColor:VelaColors.peach},thumb:{position:'absolute',top:10,width:24,height:24,borderRadius:12,backgroundColor:VelaColors.text,borderWidth:5,borderColor:VelaColors.peach,elevation:6,shadowColor:VelaColors.peach,shadowOpacity:0.3,shadowRadius:8,shadowOffset:{width:0,height:2}},rangeEnds:{flexDirection:'row',justifyContent:'space-between'},
 divider:{height:1,backgroundColor:VelaColors.border},distanceRow:{flexDirection:'row',gap:7},distanceChip:{flex:1,minHeight:36,borderRadius:13,backgroundColor:VelaColors.surfaceRaised,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:VelaColors.border},distanceChipActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},distanceText:{color:VelaColors.textSecondary,fontSize:11,fontWeight:'700'},distanceTextActive:{color:VelaColors.background},
 chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{paddingHorizontal:13,paddingVertical:9,borderRadius:18,backgroundColor:'rgba(255,255,255,0.045)',borderWidth:1,borderColor:VelaColors.border},chipActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},chipText:{color:VelaColors.textSecondary,fontSize:11,fontWeight:'600'},chipTextActive:{color:VelaColors.background,fontWeight:'800'},hint:{color:VelaColors.textMuted,fontSize:10,marginTop:4},footnote:{color:VelaColors.textMuted,fontSize:10,lineHeight:15},
 discoveryCard:{minHeight:460,borderRadius:34,padding:24,backgroundColor:'#261A38',borderWidth:1,borderColor:'rgba(200,164,255,0.34)',overflow:'hidden',justifyContent:'space-between'},glowLarge:{position:'absolute',width:300,height:300,borderRadius:150,top:45,alignSelf:'center',backgroundColor:'rgba(200,164,255,0.13)'},glowSmall:{position:'absolute',width:190,height:190,borderRadius:95,top:105,alignSelf:'center',backgroundColor:'rgba(255,177,153,0.09)'},cardTop:{flexDirection:'row',alignItems:'center',gap:8},liveDot:{width:7,height:7,borderRadius:4,backgroundColor:VelaColors.peach},cardEyebrow:{color:VelaColors.textSecondary,fontSize:9,fontWeight:'800',letterSpacing:1.5},artwork:{height:170,alignItems:'center',justifyContent:'center'},outerRing:{width:155,height:155,borderRadius:78,borderWidth:1.5,borderColor:'rgba(200,164,255,0.45)',alignItems:'center',justifyContent:'center',backgroundColor:'rgba(200,164,255,0.07)'},innerRing:{width:112,height:112,borderRadius:56,backgroundColor:'rgba(255,177,153,0.13)',alignItems:'center',justifyContent:'center'},heart:{color:VelaColors.peach,fontSize:58,lineHeight:66},sparkleTop:{position:'absolute',right:'25%',top:5,color:VelaColors.lavender,fontSize:25},sparkleBottom:{position:'absolute',left:'24%',bottom:10,color:VelaColors.peach,fontSize:20},cardTitle:{color:VelaColors.text,fontSize:24,lineHeight:29,fontWeight:'800',marginBottom:7},cardDescription:{color:VelaColors.textSecondary,fontSize:12,lineHeight:19},cardDivider:{height:1,backgroundColor:VelaColors.border,marginTop:16,marginBottom:13},trustRow:{flexDirection:'row',alignItems:'center',gap:12},shield:{color:VelaColors.lavender,fontSize:25},trustCopy:{flex:1,gap:4},trustTitle:{color:VelaColors.text,fontSize:12,fontWeight:'700'},trustText:{color:VelaColors.textMuted,fontSize:10,lineHeight:15},
 footerCard:{borderRadius:23,padding:18,backgroundColor:'rgba(255,255,255,0.045)',borderWidth:1,borderColor:VelaColors.border,gap:9},footerTitle:{color:VelaColors.text,fontSize:14,fontWeight:'800'},footerText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:17},footerButton:{minHeight:47,borderRadius:16,backgroundColor:VelaColors.peach,alignItems:'center',justifyContent:'center',marginTop:5},footerButtonText:{color:VelaColors.background,fontSize:12,fontWeight:'800'},
 filterScreen:{flex:1,backgroundColor:'#1B1229'},sheetHeader:{paddingHorizontal:20,paddingTop:8,paddingBottom:17,flexDirection:'row',alignItems:'center',gap:12,borderBottomWidth:1,borderBottomColor:VelaColors.border},sheetBack:{width:42,height:42,borderRadius:15,backgroundColor:'#342342',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:VelaColors.border},sheetBackText:{color:VelaColors.text,fontSize:27,lineHeight:30},sheetHeading:{flex:1,gap:3},sheetEyebrow:{color:VelaColors.peach,fontSize:9,fontWeight:'800',letterSpacing:1.7},sheetTitle:{color:VelaColors.text,fontSize:22,fontWeight:'800'},sheetContent:{paddingHorizontal:22,paddingTop:22,paddingBottom:26,gap:23},filterSection:{gap:12},sectionHeading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},sectionPrompt:{color:VelaColors.text,fontSize:15,fontWeight:'800'},anyRow:{flexDirection:'row',alignItems:'center',gap:9,alignSelf:'flex-start',paddingVertical:3},checkMark:{width:19,height:19,borderRadius:6,borderWidth:1,borderColor:'rgba(233,214,255,0.35)',alignItems:'center',justifyContent:'center'},checkMarkActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},checkText:{color:VelaColors.background,fontSize:12,fontWeight:'900'},anyText:{color:VelaColors.textSecondary,fontSize:12},radiusButton:{minHeight:54,paddingHorizontal:16,borderRadius:17,backgroundColor:'#30203F',borderWidth:1,borderColor:VelaColors.border,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},radiusButtonText:{color:VelaColors.text,fontSize:14,fontWeight:'700'},radiusChevron:{color:VelaColors.peach,fontSize:25},radiusPage:{flex:1,padding:24,gap:18},radiusValue:{color:VelaColors.peach,fontSize:36,fontWeight:'800'},radiusOptions:{flexDirection:'row',flexWrap:'wrap',gap:10},applyBar:{paddingHorizontal:20,paddingTop:13,paddingBottom:10,borderTopWidth:1,borderTopColor:VelaColors.border,backgroundColor:'#1B1229'},applyButton:{minHeight:54,borderRadius:18,backgroundColor:VelaColors.peach,alignItems:'center',justifyContent:'center'},applyButtonText:{color:VelaColors.background,fontSize:14,fontWeight:'900'},

});
import { useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VelaColors } from '@/constants/theme';
import { loadProfile } from '@/lib/profile-storage';
import type { VelaProfileDraft } from '@/components/profile-onboarding';

const BODY_TYPES = ['Стройное', 'Спортивное', 'Среднее', 'Крупное'];
const RELIGIONS = ['Ислам', 'Христианство', 'Иудаизм', 'Буддизм', 'Индуизм', 'Другая религия', 'Не религиозен', 'Не хочу указывать'];

export default function DiscoveryScreen() {
  const [profile,setProfile]=useState<VelaProfileDraft|null>(null);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [minAge,setMinAge]=useState(20),[maxAge,setMaxAge]=useState(35);
  const [minHeight,setMinHeight]=useState(155),[maxHeight,setMaxHeight]=useState(195);
  const [distance,setDistance]=useState(25),[bodyType,setBodyType]=useState<string[]>([]),[religion,setReligion]=useState<string[]>([]);
  useEffect(()=>{let active=true;loadProfile().then(v=>{if(active)setProfile(v)}).catch(()=>{if(active)setProfile(null)});return()=>{active=false}},[]);
  const toggle=(value:string,current:string[],setter:(next:string[])=>void)=>setter(current.includes(value)?current.filter(v=>v!==value):[...current,value]);
  const summary=useMemo(()=>`${minAge}–${maxAge} лет · ${minHeight}–${maxHeight} см · до ${distance} км`,[minAge,maxAge,minHeight,maxHeight,distance]);
  const reset=()=>{setMinAge(20);setMaxAge(35);setMinHeight(155);setMaxHeight(195);setDistance(25);setBodyType([]);setReligion([])};
  return <SafeAreaView style={styles.safeArea} edges={['top','left','right']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.header}><View style={styles.brandRow}><View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View><Text style={styles.wordmark}>Vela</Text></View><Pressable onPress={()=>setFiltersOpen(v=>!v)} style={[styles.filterButton,filtersOpen&&styles.filterButtonActive]}><Text style={styles.filterGlyph}>☷</Text></Pressable></View>
    <View style={styles.intro}><Text style={styles.eyebrow}>ТВОЙ ПОДБОР</Text><Text style={styles.title}>Ближе к тем,{"\n"}с кем совпадаешь.</Text><Text style={styles.subtitle}>Меньше случайности. Больше настоящих встреч.</Text></View>
    {filtersOpen?<View style={styles.filterPanel}>
      <View style={styles.filterTitleRow}><View><Text style={styles.panelTitle}>Тонкая настройка</Text><Text style={styles.panelSubtitle}>Кого ты хочешь встретить</Text></View><Pressable onPress={reset}><Text style={styles.resetText}>Сбросить</Text></Pressable></View>
      <RangeSlider label="Возраст" min={18} max={80} lower={minAge} upper={maxAge} unit="лет" onChange={(a,b)=>{setMinAge(a);setMaxAge(b)}}/>
      <RangeSlider label="Рост" min={140} max={220} lower={minHeight} upper={maxHeight} unit="см" onChange={(a,b)=>{setMinHeight(a);setMaxHeight(b)}}/>
      <View style={styles.divider}/>
      <View style={styles.filterTitleRow}><Text style={styles.filterLabel}>Расстояние</Text><Text style={styles.filterValue}>до {distance} км</Text></View>
      <View style={styles.distanceRow}>{[5,10,25,50,100].map(v=><Pressable key={v} onPress={()=>setDistance(v)} style={[styles.distanceChip,distance===v&&styles.distanceChipActive]}><Text style={[styles.distanceText,distance===v&&styles.distanceTextActive]}>{v}</Text></Pressable>)}</View>
      <View style={styles.divider}/><Text style={styles.filterLabel}>Телосложение</Text><View style={styles.chips}>{BODY_TYPES.map(v=><FilterChip key={v} label={v} active={bodyType.includes(v)} onPress={()=>toggle(v,bodyType,setBodyType)}/>)}</View>
      <View style={styles.divider}/><View><Text style={styles.filterLabel}>Религия</Text><Text style={styles.hint}>По желанию. Можно выбрать несколько вариантов.</Text></View>
      <View style={styles.chips}>{RELIGIONS.map(v=><FilterChip key={v} label={v} active={religion.includes(v)} onPress={()=>toggle(v,religion,setReligion)}/>)}</View>
      <Text style={styles.footnote}>Выбор добровольный. Фильтры пока сохраняются в этом сеансе и не влияют на серверную ленту.</Text>
    </View>:null}
    <View style={styles.discoveryCard}><View style={styles.glowLarge}/><View style={styles.glowSmall}/><View style={styles.cardTop}><View style={styles.liveDot}/><Text style={styles.cardEyebrow}>VELA · НАСТОЯЩИЕ ЛЮДИ</Text></View>
      <View style={styles.artwork}><View style={styles.outerRing}><View style={styles.innerRing}><Text style={styles.heart}>♡</Text></View></View><Text style={styles.sparkleTop}>✦</Text><Text style={styles.sparkleBottom}>✧</Text></View>
      <Text style={styles.cardTitle}>{profile?'Твоя история начинается':'Сначала расскажи о себе'}</Text><Text style={styles.cardDescription}>{profile?'Анкета сохранена на устройстве. Реальные анкеты появятся после подключения серверной ленты.':'Создай профиль, добавь фотографии и расскажи, кого хочешь встретить. После этого подготовим твою ленту.'}</Text>
      <View style={styles.cardDivider}/><View style={styles.trustRow}><Text style={styles.shield}>◇</Text><View style={styles.trustCopy}><Text style={styles.trustTitle}>Сначала доверие</Text><Text style={styles.trustText}>В подбор попадут только пользователи, прошедшие обязательную проверку.</Text></View></View>
    </View>
    <View style={styles.footerCard}><Text style={styles.footerTitle}>Твои фильтры</Text><Text style={styles.footerText}>{summary}{bodyType.length?` · ${bodyType.length} телослож.`:''}{religion.length?` · ${religion.length} религ.`:''}</Text><Pressable onPress={()=>setFiltersOpen(true)} style={styles.footerButton}><Text style={styles.footerButtonText}>Настроить подбор　→</Text></Pressable></View>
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
 footerCard:{borderRadius:23,padding:18,backgroundColor:'rgba(255,255,255,0.045)',borderWidth:1,borderColor:VelaColors.border,gap:9},footerTitle:{color:VelaColors.text,fontSize:14,fontWeight:'800'},footerText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:17},footerButton:{minHeight:47,borderRadius:16,backgroundColor:VelaColors.peach,alignItems:'center',justifyContent:'center',marginTop:5},footerButtonText:{color:VelaColors.background,fontSize:12,fontWeight:'800'}
});
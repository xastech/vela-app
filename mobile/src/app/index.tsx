import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, PanResponder, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VelaColors } from '@/constants/theme';
import { loadProfile } from '@/lib/profile-storage';
import type { VelaProfileDraft } from '@/components/profile-onboarding';

const BODY_TYPES = ['Стройное', 'Спортивное', 'Среднее', 'Крупное'];
const WORLDVIEWS = ['Ислам', 'Христианство', 'Иудаизм', 'Буддизм', 'Индуизм', 'Другая религия'];
const SEARCH_GENDERS = ['Мужчин', 'Женщин', 'Всех'];
const INTENTIONS = ['Серьёзные отношения', 'Новые знакомства', 'Лёгкие свидания'];
const INTENTION_DETAILS = [
  { title: 'Серьёзные отношения', description: 'Хочу найти близкого человека, построить крепкие отношения и, возможно, создать семью.', icon: '♡' },
  { title: 'Новые знакомства', description: 'Хочу встречать интересных людей, общаться, дружить и находить единомышленников.', icon: '✧' },
  { title: 'Лёгкие свидания', description: 'Хочу романтики, флирта, приятных встреч и общения без серьёзных обязательств.', icon: '♧' },
];

export default function DiscoveryScreen() {
  const [profile,setProfile]=useState<VelaProfileDraft|null>(null);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const sheetY=useRef(new Animated.Value(900)).current;
  const [radiusOpen,setRadiusOpen]=useState(false);
  const [preferenceOpen,setPreferenceOpen]=useState('');
  const [searchGender,setSearchGender]=useState('Всех');
  const [intention,setIntention]=useState<string[]>([]);
  const [minAge,setMinAge]=useState(20),[maxAge,setMaxAge]=useState(35);
  const [minHeight,setMinHeight]=useState(155),[maxHeight,setMaxHeight]=useState(195);
  const [heightAny,setHeightAny]=useState(true);
  const [distance,setDistance]=useState(25);
  const [bodyType,setBodyType]=useState<string[]>([]);
  const [bodyAny,setBodyAny]=useState(true);
  const [worldview,setWorldview]=useState('');

  useEffect(()=>{let active=true;loadProfile().then(v=>{if(active)setProfile(v)}).catch(()=>{if(active)setProfile(null)});return()=>{active=false}},[]);
  const closeFilters=()=>{Animated.timing(sheetY,{toValue:900,duration:220,useNativeDriver:true}).start(()=>{setFiltersOpen(false);setRadiusOpen(false);setPreferenceOpen('');});};
  useEffect(()=>{if(filtersOpen){sheetY.setValue(900);Animated.spring(sheetY,{toValue:0,damping:26,stiffness:220,mass:0.85,useNativeDriver:true}).start();}},[filtersOpen,sheetY]);
  const dismissResponder=useMemo(()=>PanResponder.create({
    onStartShouldSetPanResponder:()=>true,
    onMoveShouldSetPanResponder:(_,gesture)=>gesture.dy>3&&Math.abs(gesture.dy)>Math.abs(gesture.dx),
    onPanResponderMove:(_,gesture)=>{if(gesture.dy>0)sheetY.setValue(gesture.dy);},
    onPanResponderRelease:(_,gesture)=>{
      if(gesture.dy>115||gesture.vy>0.85){closeFilters();}
      else Animated.spring(sheetY,{toValue:0,damping:24,stiffness:220,useNativeDriver:true}).start();
    },
    onPanResponderTerminate:()=>Animated.spring(sheetY,{toValue:0,damping:24,stiffness:220,useNativeDriver:true}).start(),
  }),[sheetY]);
  const toggleLimited=(value:string,current:string[],setter:(next:string[])=>void,limit:number)=>{if(current.includes(value)){setter(current.filter(v=>v!==value));return;}if(current.length<limit)setter([...current,value]);};
  const toggleIntention=(value:string)=>setIntention(current=>current[0]===value?[]:[value]);
  const reset=()=>{setSearchGender('Всех');setPreferenceOpen('');setIntention([]);setMinAge(20);setMaxAge(35);setMinHeight(155);setMaxHeight(195);setHeightAny(true);setDistance(25);setBodyType([]);setBodyAny(true);setWorldview('')};
  return <SafeAreaView style={styles.safeArea} edges={['top','left','right']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.header}><View style={styles.brandRow}><View style={styles.brandMark}><Text style={styles.brandGlyph}>V</Text></View><Text style={styles.wordmark}>Vela</Text></View><Pressable onPress={()=>setFiltersOpen(v=>!v)} style={[styles.filterButton,filtersOpen&&styles.filterButtonActive]}><View style={styles.filterGlyph}>
  <View style={styles.filterGlyphLine}><View style={[styles.filterGlyphKnob,{left:3}]}/></View>
  <View style={styles.filterGlyphLine}><View style={[styles.filterGlyphKnob,{left:10}]}/></View>
  <View style={styles.filterGlyphLine}><View style={[styles.filterGlyphKnob,{left:6}]}/></View>
</View><Text style={styles.filterButtonText}>Фильтры</Text></Pressable></View>
    <View style={styles.intro}><Text style={styles.eyebrow}>ТВОЙ ПОДБОР</Text><Text style={styles.title}>Ближе к тем,{"\n"}с кем совпадаешь.</Text><Text style={styles.subtitle}>Меньше случайности. Больше настоящих встреч.</Text></View>
    <Modal visible={filtersOpen} animationType="none" presentationStyle="overFullScreen" transparent statusBarTranslucent onRequestClose={closeFilters}>
      <View style={styles.modalOverlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={closeFilters} />
      <Animated.View style={[styles.filterScreen,{transform:[{translateY:sheetY}]}]}>
      <SafeAreaView style={styles.filterSafeArea} edges={['top','left','right','bottom']}>
        <View style={styles.sheetHeader}>
          <View {...dismissResponder.panHandlers} style={styles.dragHandleArea}><View style={styles.dragHandle}/></View>
          <Pressable onPress={()=>radiusOpen?setRadiusOpen(false):preferenceOpen?setPreferenceOpen(''):closeFilters()} style={styles.sheetBack}><Text style={styles.sheetBackText}>{radiusOpen||preferenceOpen?'‹':'×'}</Text></Pressable>
          <View style={styles.sheetHeading}><Text style={styles.sheetEyebrow}>VELA · ПОДБОР</Text><Text style={styles.sheetTitle}>{radiusOpen?'Радиус поиска':preferenceOpen||'Фильтры'}</Text></View>
          {!radiusOpen&&!preferenceOpen?<Pressable onPress={reset}><Text style={styles.resetText}>Сбросить</Text></Pressable>:<View style={styles.resetPlaceholder}/>}
        </View>
        {radiusOpen ? <View style={styles.detailPage}>
          <Text style={styles.detailTitle}>Радиус поиска</Text>
          <Text style={styles.detailSubtitle}>Как далеко ты готов(а) искать?</Text>
          <Text style={styles.radiusValue}>До {distance===100?'99+':distance} км</Text>
          <View style={styles.radiusOptions}>{[5,10,25,50,100,200].map(v=><FilterChip key={v} label={v+' км'} active={distance===v} onPress={()=>setDistance(v)}/>)}</View>
        </View> : preferenceOpen === 'Цель знакомства' ? <ScrollView contentContainerStyle={styles.detailContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.detailTitle}>Цель знакомства</Text>
          <Text style={styles.detailSubtitle}>Что ты ищешь на Vela?</Text>
          {INTENTION_DETAILS.map(item=><Pressable key={item.title} onPress={()=>toggleIntention(item.title)} style={[styles.intentCard,intention.includes(item.title)&&styles.intentCardActive]}>
            <Text style={[styles.intentIcon,intention.includes(item.title)&&styles.intentIconActive]}>{item.icon}</Text>
            <View style={styles.intentCopy}><Text style={styles.intentTitle}>{item.title}</Text><Text style={styles.intentDescription}>{item.description}</Text></View>
            <View style={[styles.intentRadio,intention.includes(item.title)&&styles.intentRadioActive]}>{intention.includes(item.title)?<Text style={styles.intentCheck}>✓</Text>:null}</View>
          </Pressable>)}
          <Text style={styles.detailHint}>Можно выбрать до трёх вариантов или оставить без фильтра.</Text>
        </ScrollView> : preferenceOpen === 'Мировоззрение' ? <ScrollView contentContainerStyle={styles.detailContent}>
          <Text style={styles.detailTitle}>Мировоззрение</Text><Text style={styles.detailSubtitle}>Что тебе ближе?</Text>
          <View style={styles.optionList}>{['Не важно',...WORLDVIEWS].map(v=><Pressable key={v} onPress={()=>setWorldview(v==='Не важно'?'':v)} style={[styles.optionRow,(worldview===v||(v==='Не важно'&&!worldview))&&styles.optionRowActive]}><Text style={styles.optionText}>{v}</Text><Text style={styles.optionCheck}>{(worldview===v||(v==='Не важно'&&!worldview))?'✓':'○'}</Text></Pressable>)}</View>
        </ScrollView> : preferenceOpen === 'Рост' ? <ScrollView contentContainerStyle={styles.detailContent}>
          <Text style={styles.detailTitle}>Рост</Text><Text style={styles.detailSubtitle}>Выбери подходящий диапазон</Text>
          <Text style={styles.detailValue}>{heightAny?'Не важно':`${minHeight}–${maxHeight} см`}</Text>
          <RangeSlider min={140} max={220} lower={minHeight} upper={maxHeight} onChange={(a,b)=>{setMinHeight(a);setMaxHeight(b);setHeightAny(false)}}/>
          <Pressable onPress={()=>setHeightAny(v=>!v)} style={styles.anyRow}><View style={[styles.checkMark,heightAny&&styles.checkMarkActive]}>{heightAny?<Text style={styles.checkText}>✓</Text>:null}</View><Text style={styles.anyText}>Рост не важен</Text></Pressable>
        </ScrollView> : preferenceOpen === 'Телосложение' ? <ScrollView contentContainerStyle={styles.detailContent}>
          <Text style={styles.detailTitle}>Телосложение</Text><Text style={styles.detailSubtitle}>Можно выбрать до двух вариантов</Text>
          <View style={styles.optionList}>{BODY_TYPES.map(v=><Pressable key={v} onPress={()=>{if(bodyType.includes(v)){const next=bodyType.filter(item=>item!==v);setBodyType(next);setBodyAny(next.length===0);}else if(bodyType.length<2){setBodyType([...bodyType,v]);setBodyAny(false);}}} style={[styles.optionRow,bodyType.includes(v)&&!bodyAny&&styles.optionRowActive]}><Text style={styles.optionText}>{v}</Text><Text style={styles.optionCheck}>{bodyType.includes(v)&&!bodyAny?'✓':'○'}</Text></Pressable>)}</View>
          <Pressable onPress={()=>setBodyAny(v=>!v)} style={styles.anyRow}><View style={[styles.checkMark,bodyAny&&styles.checkMarkActive]}>{bodyAny?<Text style={styles.checkText}>✓</Text>:null}</View><Text style={styles.anyText}>Телосложение не важно</Text></Pressable>
        </ScrollView> : <ScrollView contentContainerStyle={styles.preferenceContent} showsVerticalScrollIndicator={false}>
          <View style={styles.preferenceHeading}><Text style={styles.preferenceTitle}>Предпочтения поиска</Text><Text style={styles.preferenceSubtitle}>Настрой, кого ты хочешь видеть в рекомендациях</Text></View>
          <View style={styles.filterSection}><Text style={styles.sectionPrompt}>Кого искать</Text><View style={styles.genderOptions}>{[{v:'Мужчин',icon:'♂'},{v:'Женщин',icon:'♀'},{v:'Всех',icon:'♧'}].map(item=><Pressable key={item.v} onPress={()=>setSearchGender(item.v)} style={[styles.genderCard,searchGender===item.v&&styles.genderCardActive]}><Text style={[styles.genderIcon,searchGender===item.v&&styles.genderIconActive]}>{item.icon}</Text><Text style={[styles.genderText,searchGender===item.v&&styles.genderTextActive]}>{item.v}</Text></Pressable>)}</View></View>
          <View style={styles.filterSection}><View style={styles.sectionHeading}><Text style={styles.sectionPrompt}>Возраст</Text><Text style={styles.mainValue}>{minAge}–{maxAge} лет</Text></View><RangeSlider min={18} max={80} lower={minAge} upper={maxAge} onChange={(a,b)=>{setMinAge(a);setMaxAge(b)}}/></View>
          <View style={styles.filterSection}><View style={styles.sectionHeading}><Text style={styles.sectionPrompt}>Радиус поиска</Text><Text style={styles.mainValue}>до {distance===100?'99+':distance} км</Text></View>
            <SingleSlider min={0} max={100} step={5} value={distance} onChange={setDistance}/>
          </View>
          <View style={styles.preferenceDivider}/>
          <View style={styles.filterSection}>
            <Text style={styles.sectionPrompt}>Дополнительные предпочтения</Text><Text style={styles.detailHint}>Необязательно, но поможет находить более подходящих людей</Text>
            <PreferenceRow icon="♡" title="Цель знакомства" value={intention.length?intention.join(', '):'Не важно'} onPress={()=>setPreferenceOpen('Цель знакомства')}/>
            <PreferenceRow icon="✧" title="Мировоззрение" value={worldview||'Не важно'} onPress={()=>setPreferenceOpen('Мировоззрение')}/>
            <PreferenceRow icon="⌁" title="Рост" value={heightAny?'Не важно':`от ${minHeight} до ${maxHeight} см`} onPress={()=>setPreferenceOpen('Рост')}/>
            <PreferenceRow icon="◈" title="Телосложение" value={bodyAny?'Не важно':bodyType.join(', ')} onPress={()=>setPreferenceOpen('Телосложение')}/>
          </View>
          <Text style={styles.footnote}>Фильтры пока сохраняются в этом сеансе. Подключение к серверной ленте будет следующим этапом.</Text>
        </ScrollView>}
        <View style={styles.applyBar}><Pressable onPress={()=>{if(radiusOpen){setRadiusOpen(false);return;}if(preferenceOpen){setPreferenceOpen('');return;}closeFilters()}} style={styles.applyButton}><Text style={styles.applyButtonText}>{radiusOpen||preferenceOpen?'Готово':'Применить фильтры'}</Text></Pressable></View>
      </SafeAreaView>
      </Animated.View>
      </View>
    </Modal>
    <View style={styles.discoveryCard}><View style={styles.glowLarge}/><View style={styles.glowSmall}/><View style={styles.cardTop}><View style={styles.liveDot}/><Text style={styles.cardEyebrow}>VELA · НАСТОЯЩИЕ ЛЮДИ</Text></View>
      <View style={styles.artwork}><View style={styles.outerRing}><View style={styles.innerRing}><Text style={styles.heart}>♡</Text></View></View><Text style={styles.sparkleTop}>✦</Text><Text style={styles.sparkleBottom}>✧</Text></View>
      <Text style={styles.cardTitle}>{profile?'Твоя история начинается':'Сначала расскажи о себе'}</Text><Text style={styles.cardDescription}>{profile?'Анкета сохранена на устройстве. Реальные анкеты появятся после подключения серверной ленты.':'Создай профиль, добавь фотографии и расскажи, кого хочешь встретить. После этого подготовим твою ленту.'}</Text>
      <View style={styles.cardDivider}/><View style={styles.trustRow}><Text style={styles.shield}>◇</Text><View style={styles.trustCopy}><Text style={styles.trustTitle}>Сначала доверие</Text><Text style={styles.trustText}>В подбор попадут только пользователи, прошедшие обязательную проверку.</Text></View></View>
    </View>
  </ScrollView></SafeAreaView>;
}
function PreferenceRow({icon,title,value,onPress}:{icon:string;title:string;value:string;onPress:()=>void}){return <Pressable onPress={onPress} style={styles.preferenceRow}><Text style={styles.preferenceRowIcon}>{icon}</Text><Text style={styles.preferenceRowTitle}>{title}</Text><Text numberOfLines={1} style={styles.preferenceRowValue}>{value}</Text><Text style={styles.preferenceChevron}>›</Text></Pressable>}
function FilterChip({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}){return <Pressable onPress={onPress} style={[styles.chip,active&&styles.chipActive]}><Text style={[styles.chipText,active&&styles.chipTextActive]}>{label}</Text></Pressable>}
function RangeSlider({min,max,lower,upper,onChange}:{min:number;max:number;lower:number;upper:number;onChange:(a:number,b:number)=>void}){
 const [width,setWidth]=useState(1);
 const current=useRef({lower,upper,onChange,min,max,width});
 const drag=useRef({startLower:lower,startUpper:upper,active:'lower' as 'lower'|'upper'});
 current.current={lower,upper,onChange,min,max,width};
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>true,
  onMoveShouldSetPanResponder:()=>true,
  onPanResponderGrant:(event)=>{
   const v=current.current,usable=Math.max(1,v.width-24),x=Math.max(0,Math.min(usable,event.nativeEvent.locationX-12));
   const lowX=(v.lower-v.min)/(v.max-v.min)*usable,highX=(v.upper-v.min)/(v.max-v.min)*usable;
   const active=Math.abs(x-lowX)<=Math.abs(x-highX)?'lower':'upper';
   drag.current={startLower:v.lower,startUpper:v.upper,active};
   const picked=Math.round(v.min+x/usable*(v.max-v.min));
   if(active==='lower')v.onChange(Math.max(v.min,Math.min(v.upper-1,picked)),v.upper);
   else v.onChange(v.lower,Math.min(v.max,Math.max(v.lower+1,picked)));
  },
  onPanResponderMove:(_,g)=>{
   const v=current.current,usable=Math.max(1,v.width-24),delta=Math.round(g.dx/usable*(v.max-v.min));
   if(drag.current.active==='lower')v.onChange(Math.max(v.min,Math.min(drag.current.startUpper-1,drag.current.startLower+delta)),drag.current.startUpper);
   else v.onChange(drag.current.startLower,Math.min(v.max,Math.max(drag.current.startLower+1,drag.current.startUpper+delta)));
  },
  onPanResponderTerminationRequest:()=>false,
 }),[]);
 const usable=Math.max(1,width-24),left=12+(lower-min)/(max-min)*usable,right=12+(upper-min)/(max-min)*usable;
 return <View style={styles.rangeBlock}>
  <View style={styles.track} onLayout={e=>setWidth(Math.max(1,e.nativeEvent.layout.width))} {...responder.panHandlers}>
   <View pointerEvents="none" style={styles.trackBase}/>
   <View pointerEvents="none" style={[styles.trackActive,{left,width:right-left}]}/>
   <View pointerEvents="none" style={[styles.thumb,{left,marginLeft:-12}]}/>
   <View pointerEvents="none" style={[styles.thumb,{left:right,marginLeft:-12}]}/>
  </View>
 </View>;
}
function SingleSlider({min,max,step=1,value,onChange}:{min:number;max:number;step?:number;value:number;onChange:(v:number)=>void}){
 const [width,setWidth]=useState(1);
 const current=useRef({value,onChange,min,max,width,step});
 const start=useRef(value);
 current.current={value,onChange,min,max,width,step};
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>true,onMoveShouldSetPanResponder:()=>true,
  onPanResponderGrant:(event)=>{const v=current.current,usable=Math.max(1,v.width-24),x=Math.max(0,Math.min(usable,event.nativeEvent.locationX-12));start.current=Math.round((v.min+x/usable*(v.max-v.min))/v.step)*v.step;v.onChange(Math.max(v.min,Math.min(v.max,start.current)));},
  onPanResponderMove:(_,g)=>{const v=current.current,usable=Math.max(1,v.width-24);v.onChange(Math.max(v.min,Math.min(v.max,Math.round((start.current+Math.round(g.dx/usable*(v.max-v.min)))/v.step)*v.step)));},
  onPanResponderTerminationRequest:()=>false,
 }),[]);
 const usable=Math.max(1,width-24),left=12+(value-min)/(max-min)*usable;
 return <View style={styles.rangeBlock}>
  <View style={styles.track} onLayout={e=>setWidth(Math.max(1,e.nativeEvent.layout.width))} {...responder.panHandlers}>
   <View pointerEvents="none" style={styles.trackBase}/><View pointerEvents="none" style={[styles.trackActive,{left:12,width:left-12}]}/><View pointerEvents="none" style={[styles.thumb,{left,marginLeft:-12}]}/>
  </View>
 </View>;
}const styles=StyleSheet.create({
 safeArea:{flex:1,backgroundColor:VelaColors.background},content:{paddingHorizontal:20,paddingTop:8,paddingBottom:34,gap:20},header:{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 brandRow:{flexDirection:'row',alignItems:'center',gap:9},brandMark:{width:32,height:32,borderRadius:12,backgroundColor:'rgba(200,164,255,0.14)',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',alignItems:'center',justifyContent:'center'},brandGlyph:{color:VelaColors.peach,fontSize:18,fontWeight:'800'},wordmark:{color:VelaColors.text,fontSize:23,fontWeight:'700',letterSpacing:-0.7},
 filterButton:{minWidth:112,height:44,paddingHorizontal:14,borderRadius:16,backgroundColor:VelaColors.surfaceRaised,borderWidth:1,borderColor:VelaColors.border,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8},filterButtonActive:{backgroundColor:VelaColors.peach},filterGlyph:{width:19,height:17,justifyContent:'space-between'},filterGlyphLine:{height:2,width:18,borderRadius:2,backgroundColor:VelaColors.text,justifyContent:'center'},filterGlyphKnob:{position:'absolute',width:6,height:6,borderRadius:3,backgroundColor:VelaColors.peach,borderWidth:1,borderColor:'#1B1229'},filterButtonText:{color:VelaColors.text,fontSize:13,fontWeight:'700'},
 intro:{gap:9,paddingTop:6},eyebrow:{color:VelaColors.peach,fontSize:10,fontWeight:'800',letterSpacing:2},title:{color:VelaColors.text,fontSize:34,lineHeight:40,fontWeight:'800',letterSpacing:-1.1},subtitle:{color:VelaColors.textSecondary,fontSize:13,lineHeight:20},
 filterPanel:{borderRadius:28,padding:20,backgroundColor:'#24182F',borderWidth:1,borderColor:'rgba(200,164,255,0.25)',gap:17},filterTitleRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},panelTitle:{color:VelaColors.text,fontSize:19,fontWeight:'800'},panelSubtitle:{color:VelaColors.textMuted,fontSize:11,marginTop:4},resetText:{color:VelaColors.peach,fontSize:11,fontWeight:'800'},resetPlaceholder:{width:56},
 filterLabel:{color:VelaColors.text,fontSize:12,fontWeight:'800'},filterValue:{color:VelaColors.peach,fontSize:12,fontWeight:'800'},rangeBlock:{gap:0},rangeHeading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},track:{height:38,justifyContent:'center',marginHorizontal:2,paddingHorizontal:0},trackBase:{position:'absolute',left:12,right:12,height:5,borderRadius:3,backgroundColor:'#684568'},trackActive:{position:'absolute',height:5,borderRadius:3,backgroundColor:VelaColors.peach},thumb:{position:'absolute',top:8,width:22,height:22,borderRadius:11,backgroundColor:VelaColors.peach,borderWidth:3,borderColor:'#FFE9DF',elevation:9,shadowColor:VelaColors.peach,shadowOpacity:0.65,shadowRadius:9,shadowOffset:{width:0,height:0}},rangeEnds:{flexDirection:'row',justifyContent:'space-between'},
 divider:{height:1,backgroundColor:VelaColors.border},distanceRow:{flexDirection:'row',gap:7},distanceChip:{flex:1,minHeight:36,borderRadius:13,backgroundColor:VelaColors.surfaceRaised,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:VelaColors.border},distanceChipActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},distanceText:{color:VelaColors.textSecondary,fontSize:11,fontWeight:'700'},distanceTextActive:{color:VelaColors.background},
 chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{paddingHorizontal:13,paddingVertical:9,borderRadius:18,backgroundColor:'rgba(255,255,255,0.045)',borderWidth:1,borderColor:VelaColors.border},chipActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},chipText:{color:VelaColors.textSecondary,fontSize:11,fontWeight:'600'},chipTextActive:{color:VelaColors.background,fontWeight:'800'},hint:{color:VelaColors.textMuted,fontSize:10,marginTop:4},footnote:{color:VelaColors.textMuted,fontSize:10,lineHeight:15},
 discoveryCard:{minHeight:460,borderRadius:34,padding:24,backgroundColor:'#261A38',borderWidth:1,borderColor:'rgba(200,164,255,0.34)',overflow:'hidden',justifyContent:'space-between'},glowLarge:{position:'absolute',width:300,height:300,borderRadius:150,top:45,alignSelf:'center',backgroundColor:'rgba(200,164,255,0.13)'},glowSmall:{position:'absolute',width:190,height:190,borderRadius:95,top:105,alignSelf:'center',backgroundColor:'rgba(255,177,153,0.09)'},cardTop:{flexDirection:'row',alignItems:'center',gap:8},liveDot:{width:7,height:7,borderRadius:4,backgroundColor:VelaColors.peach},cardEyebrow:{color:VelaColors.textSecondary,fontSize:9,fontWeight:'800',letterSpacing:1.5},artwork:{height:170,alignItems:'center',justifyContent:'center'},outerRing:{width:155,height:155,borderRadius:78,borderWidth:1.5,borderColor:'rgba(200,164,255,0.45)',alignItems:'center',justifyContent:'center',backgroundColor:'rgba(200,164,255,0.07)'},innerRing:{width:112,height:112,borderRadius:56,backgroundColor:'rgba(255,177,153,0.13)',alignItems:'center',justifyContent:'center'},heart:{color:VelaColors.peach,fontSize:58,lineHeight:66},sparkleTop:{position:'absolute',right:'25%',top:5,color:VelaColors.lavender,fontSize:25},sparkleBottom:{position:'absolute',left:'24%',bottom:10,color:VelaColors.peach,fontSize:20},cardTitle:{color:VelaColors.text,fontSize:24,lineHeight:29,fontWeight:'800',marginBottom:7},cardDescription:{color:VelaColors.textSecondary,fontSize:12,lineHeight:19},cardDivider:{height:1,backgroundColor:VelaColors.border,marginTop:16,marginBottom:13},trustRow:{flexDirection:'row',alignItems:'center',gap:12},shield:{color:VelaColors.lavender,fontSize:25},trustCopy:{flex:1,gap:4},trustTitle:{color:VelaColors.text,fontSize:12,fontWeight:'700'},trustText:{color:VelaColors.textMuted,fontSize:10,lineHeight:15},
 footerCard:{borderRadius:23,padding:18,backgroundColor:'rgba(255,255,255,0.045)',borderWidth:1,borderColor:VelaColors.border,gap:9},footerTitle:{color:VelaColors.text,fontSize:14,fontWeight:'800'},footerText:{color:VelaColors.textSecondary,fontSize:11,lineHeight:17},footerButton:{minHeight:47,borderRadius:16,backgroundColor:VelaColors.peach,alignItems:'center',justifyContent:'center',marginTop:5},footerButtonText:{color:VelaColors.background,fontSize:12,fontWeight:'800'},
 modalOverlay:{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(9,4,16,0.58)'},filterScreen:{height:'94%',backgroundColor:'#1B1229',borderTopLeftRadius:30,borderTopRightRadius:30,overflow:'hidden'},filterSafeArea:{flex:1},dragHandleArea:{position:'absolute',top:0,left:0,right:0,height:25,alignItems:'center',justifyContent:'center',zIndex:5},dragHandle:{width:42,height:5,borderRadius:3,backgroundColor:'rgba(255,224,235,0.55)'},preferenceContent:{paddingHorizontal:20,paddingTop:12,paddingBottom:24,gap:23},preferenceHeading:{alignItems:'center',gap:9,paddingHorizontal:16,paddingBottom:4},preferenceTitle:{color:VelaColors.text,fontSize:27,fontWeight:'800',textAlign:'center'},preferenceSubtitle:{color:VelaColors.textSecondary,fontSize:13,lineHeight:20,textAlign:'center',maxWidth:300},genderOptions:{flexDirection:'row',gap:9},genderCard:{flex:1,minHeight:64,borderRadius:25,backgroundColor:'#34213D',borderWidth:1,borderColor:'rgba(226,177,226,0.12)',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7},genderCardActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},genderIcon:{fontSize:23,color:VelaColors.text},genderIconActive:{color:'#29152F'},genderText:{fontSize:12,color:VelaColors.text,fontWeight:'700'},genderTextActive:{color:'#29152F'},mainValue:{color:VelaColors.text,fontSize:14},preferenceDivider:{height:1,backgroundColor:'rgba(235,204,238,0.2)',marginTop:0},detailHint:{color:VelaColors.textSecondary,fontSize:12,lineHeight:18},preferenceRow:{minHeight:58,paddingHorizontal:14,borderRadius:24,backgroundColor:'#382440',borderWidth:1,borderColor:'rgba(235,204,238,0.12)',flexDirection:'row',alignItems:'center',gap:10},preferenceRowIcon:{color:VelaColors.text,fontSize:24,width:26,textAlign:'center'},preferenceRowTitle:{color:VelaColors.text,fontSize:13,fontWeight:'600',flex:1},preferenceRowValue:{color:VelaColors.textSecondary,fontSize:11,maxWidth:130},preferenceChevron:{color:VelaColors.text,fontSize:24},detailPage:{flex:1,padding:24,gap:18},detailContent:{paddingHorizontal:22,paddingTop:26,paddingBottom:28,gap:18},detailTitle:{color:VelaColors.text,fontSize:27,fontWeight:'800',textAlign:'center'},detailSubtitle:{color:VelaColors.textSecondary,fontSize:14,textAlign:'center',lineHeight:21,marginBottom:8},detailValue:{color:VelaColors.peach,fontSize:26,fontWeight:'800'},intentCard:{minHeight:142,borderRadius:30,padding:17,backgroundColor:'#382440',borderWidth:1.5,borderColor:'rgba(235,204,238,0.1)',flexDirection:'row',alignItems:'center',gap:13},intentCardActive:{borderColor:VelaColors.peach,backgroundColor:'#442B43',shadowColor:VelaColors.peach,shadowOpacity:0.24,shadowRadius:14,elevation:6},intentIcon:{width:48,color:VelaColors.text,fontSize:40,textAlign:'center'},intentIconActive:{color:VelaColors.peach},intentCopy:{flex:1,gap:8},intentTitle:{color:VelaColors.text,fontSize:17,fontWeight:'800'},intentDescription:{color:VelaColors.textSecondary,fontSize:12,lineHeight:19},intentRadio:{width:27,height:27,borderRadius:14,borderWidth:2,borderColor:'#8D5A8A',alignItems:'center',justifyContent:'center'},intentRadioActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},intentCheck:{color:'#29152F',fontSize:16,fontWeight:'900'},optionList:{gap:9},optionRow:{minHeight:54,paddingHorizontal:17,borderRadius:20,backgroundColor:'#382440',borderWidth:1,borderColor:'rgba(235,204,238,0.12)',flexDirection:'row',alignItems:'center',justifyContent:'space-between'},optionRowActive:{borderColor:VelaColors.peach,backgroundColor:'#442B43'},optionText:{color:VelaColors.text,fontSize:14},optionCheck:{color:VelaColors.peach,fontSize:20,fontWeight:'700'},sheetHeader:{paddingHorizontal:20,paddingTop:27,paddingBottom:17,flexDirection:'row',alignItems:'center',gap:12,borderBottomWidth:1,borderBottomColor:VelaColors.border},sheetBack:{width:42,height:42,borderRadius:15,backgroundColor:'#342342',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:VelaColors.border},sheetBackText:{color:VelaColors.text,fontSize:27,lineHeight:30},sheetHeading:{flex:1,gap:3},sheetEyebrow:{color:VelaColors.peach,fontSize:9,fontWeight:'800',letterSpacing:1.7},sheetTitle:{color:VelaColors.text,fontSize:22,fontWeight:'800'},sheetContent:{paddingHorizontal:22,paddingTop:22,paddingBottom:26,gap:23},filterSection:{gap:12},sectionHeading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},sectionPrompt:{color:VelaColors.text,fontSize:15,fontWeight:'800'},anyRow:{flexDirection:'row',alignItems:'center',gap:9,alignSelf:'flex-start',paddingVertical:3},checkMark:{width:19,height:19,borderRadius:6,borderWidth:1,borderColor:'rgba(233,214,255,0.35)',alignItems:'center',justifyContent:'center'},checkMarkActive:{backgroundColor:VelaColors.peach,borderColor:VelaColors.peach},checkText:{color:VelaColors.background,fontSize:12,fontWeight:'900'},anyText:{color:VelaColors.textSecondary,fontSize:12},radiusButton:{minHeight:54,paddingHorizontal:16,borderRadius:17,backgroundColor:'#30203F',borderWidth:1,borderColor:VelaColors.border,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},radiusButtonText:{color:VelaColors.text,fontSize:14,fontWeight:'700'},radiusChevron:{color:VelaColors.peach,fontSize:25},radiusPage:{flex:1,padding:24,gap:18},radiusValue:{color:VelaColors.peach,fontSize:36,fontWeight:'800'},radiusOptions:{flexDirection:'row',flexWrap:'wrap',gap:10},applyBar:{paddingHorizontal:20,paddingTop:13,paddingBottom:10,borderTopWidth:1,borderTopColor:VelaColors.border,backgroundColor:'#1B1229'},applyButton:{minHeight:54,borderRadius:18,backgroundColor:VelaColors.peach,alignItems:'center',justifyContent:'center'},applyButtonText:{color:VelaColors.background,fontSize:14,fontWeight:'900'},

});
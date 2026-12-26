export const tags=['Gold','Steel','Flame','Arcana']
export const species=[
 ['Coin Imp',0,'horn','stab','Cutpurse','steal'],
 ['Rime Maw',3,'wolf','leap','Icefang','freeze'],
 ['Cinder Bat',2,'wing','dive','Sunwing','burn'],
 ['Scrap Knight',1,'helm','cleave','Bulwark','guard'],
 ['Hex Rat',3,'rat','stab','Plaguejaw','venom'],
 ['Gilt Widow',0,'spider','web','Silk Queen','freeze'],
 ['Coal Slug',2,'slug','spit','Kilnheart','burn'],
 ['Iron Crow',1,'beak','dive','Razorwing','double'],
 ['Brass Golem',1,'block','smash','Storm Colossus','shock'],
 ['Vault Witch',3,'hat','ray','Night Oracle','drain'],
 ['Toll Keeper',0,'hood','smash','Collector','steal'],
 ['Ash Hound',2,'hound','leap','Hellhound','burn'],
 ['Mirror Eel',3,'eel','ray','Prism','guard'],
 ['Pike Beetle',1,'beetle','lance','Ironclad','guard'],
 ['Ruby Drake',2,'drake','spit','Firestorm','double'],
 ['Mint Devil',0,'devil','cleave','Usurer','drain'],
 ['Bone Archer',1,'skull','ray','Deadeye','double'],
 ['Abyss Seer',3,'eye','ray','Void Star','shock'],
 ['Tax Hydra',0,'hydra','spit','Manymouth','double'],
 ['Furnace King',2,'kiln','smash','Inferno','burn'],
 ['Blade Saint',1,'saint','lance','Executioner','double'],
 ['Soul Moth',3,'moth','web','Eclipse','drain'],
 ['Gold Lich',0,'lich','ray','Death Mint','steal'],
 ['Vault Warden',1,'crown','smash','Last Dominion','guard']
].map(([name,tag,body,attack,apex,power],id)=>{
 const tier=id<8?1:id<17?2:3
 return {id,name,tag,body,attack,apex,power,tier,hp:id===23?24:tier*2+2,
 range:({ray:5,spit:3,lance:2,web:3,dive:2,leap:2})[attack]||1,
 damage:id===23?8:tier+1+(attack==='smash'?1:0)}
})

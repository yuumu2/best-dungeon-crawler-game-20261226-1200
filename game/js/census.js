import {floors,biomes} from './floor_gen.js'
import {species} from './data_species.js'
import {items} from './data_items.js'
import {traps} from './data_traps.js'
import {feats} from './data_feats.js'
import {spells} from './data_spells.js'
export const census={floors:floors.length,chambers:floors.flatMap(f=>f.rooms).length,
 biomes:biomes.length,species:species.length,items:items.length,spells:spells.length,traps:traps.length,feats:feats.length}

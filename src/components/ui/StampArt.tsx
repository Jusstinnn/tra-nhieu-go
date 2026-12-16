import {Art} from './Tour'
import type {MissionId} from '../../state/types'

export function StampArt({id,collected}:{id:MissionId;collected:boolean}){
  return <span aria-hidden="true" className="stamp-art" data-collected={collected}><Art id={id}/></span>
}

import { Placeholder } from '../../app/Placeholder'
import type { MissionId } from '../../state/types'
export function Mission({ id }: { id: MissionId }) { return <Placeholder title={id} /> }
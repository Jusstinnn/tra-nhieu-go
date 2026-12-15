import { Placeholder } from '../../app/Placeholder'
import { useProgress } from '../../state/ProgressContext'
import { shell } from '../../app/translations'
export function Crafts() { const { progress } = useProgress(); return <Placeholder title={shell[progress.locale].crafts} /> }
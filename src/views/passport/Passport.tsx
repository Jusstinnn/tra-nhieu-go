import { Placeholder } from '../../app/Placeholder'
import { useProgress } from '../../state/ProgressContext'
import { shell } from '../../app/translations'
export function Passport() { const { progress } = useProgress(); return <Placeholder title={shell[progress.locale].passport} /> }
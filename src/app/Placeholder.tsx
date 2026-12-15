import { useProgress } from '../state/ProgressContext'
import { shell } from './translations'
export function Placeholder({ title }: { title: string }) { const { progress } = useProgress(); return <section><h1>{title}</h1><p>{shell[progress.locale].placeholder}</p></section> }
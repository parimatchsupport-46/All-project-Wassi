import Header from '../../components/Header'
import ChatCore from './ChatCore'
export default function ChatPage() { return <><Header showMenu /><ChatCore project="parimatch" base={import.meta.env.VITE_API_BASE_URL} back="/site" /></> }

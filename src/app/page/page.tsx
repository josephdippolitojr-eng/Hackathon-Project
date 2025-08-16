import Image from 'next/image'
import Search from '@/components/Search'

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="flex flex-col items-center justify-center">
                <h1>Search Topic</h1>
                <Search />
            </div>
        </main>
    )
}
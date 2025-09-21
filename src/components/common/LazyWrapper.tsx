import { Suspense } from 'react'
import PageLoader from './PageLoader'

const LazyWrapper = ({ children }: { children: React.ReactNode }) => (
    <Suspense fallback={<PageLoader />}>
        {children}
    </Suspense>
)

export default LazyWrapper

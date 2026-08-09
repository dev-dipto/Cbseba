import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder.jsx'

export default function ProductDetails() {
  const { slug } = useParams()
  return <PagePlaceholder title={`Product: ${slug}`} note="Product details placeholder." />
}

import List from '../../Components/List'
import SectionContent from '../../Components/SectionContent'
import { usePackages } from '../../Hooks/usePackages'
import { getNewestVersion } from '../../Utils/version'

export default function PackageList() {
  const { packages, loading, error } = usePackages()

  if (loading) {
    return (
      <SectionContent>
        <div className='ios-status-loading'>Loading packages...</div>
      </SectionContent>
    )
  }

  if (error) {
    return (
      <SectionContent>
        <div className='ios-status-error'>Error loading packages: {error}</div>
      </SectionContent>
    )
  }

  return (
    <List
      items={packages}
      createRow={(p) => ({
        id: p.id,
        title: p.name,
        subtitle: p.subtitle,
        leadingImage: p.icon,
        rightText: getNewestVersion(p.versions),
        showArrow: true,
        to: `/depiction/${p.id}`
      })}
    />
  )
}

interface ChangelogEntryProps {
  version: string
  date: string
  changes: string[]
}

function formatReleaseDate(dateString: string): string | null {
  if (!dateString) return null
  const parsed = new Date(dateString)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export default function ChangelogEntry({ version, date, changes }: ChangelogEntryProps) {
  const formattedDate = formatReleaseDate(date)
  const nonEmptyChanges = changes.map((c) => c.trim()).filter((c) => c.length > 0)

  return (
    <div className='ios-changelog-entry'>
      <div className='ios-changelog-header'>
        <span className='ios-changelog-version'>Version {version}</span>
        {formattedDate && <span className='ios-changelog-date'>{formattedDate}</span>}
      </div>
      {nonEmptyChanges.length > 0 ? (
        <ul className='ios-changelog-list'>
          {nonEmptyChanges.map((change, index) => (
            <li key={`${version}-${index}`}>{change}</li>
          ))}
        </ul>
      ) : (
        <p className='ios-changelog-empty'>No changelog notes provided for this version.</p>
      )}
    </div>
  )
}

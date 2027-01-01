import { Link } from 'react-router'
import GlossyImage from './GlossyImage'

export interface ListItem {
  id: string
  title: string
  subtitle?: string
  rightText?: string
  showArrow?: boolean
  leadingImage?: string
  to?: string
  href?: string
  external?: boolean
}

interface ListProps<T> {
  items: T[]
  createRow: (item: T) => ListItem
  onItemClick?: (item: T) => void
}

function Chevron() {
  return (
    <span className='ios-list-chevron' aria-hidden='true'>
      <svg width='8' height='13' viewBox='0 0 8 13' fill='none'>
        <path
          d='M1.5 1.5L6.5 6.5L1.5 11.5'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    </span>
  )
}

export default function List<T>({ items, createRow, onItemClick }: ListProps<T>) {
  return (
    <div className='ios-list'>
      {items.map((item) => {
        const row = createRow(item)
        const content = (
          <>
            <div className='ios-list-left'>
              {row.leadingImage && <GlossyImage src={row.leadingImage} alt={row.title} size={34} borderRadius='7px' />}
              <div className='ios-list-text'>
                <div className='ios-list-title'>{row.title}</div>
                {row.subtitle && <div className='ios-list-subtitle'>{row.subtitle}</div>}
              </div>
            </div>
            {(row.rightText || row.showArrow) && (
              <div className='ios-list-right'>
                {row.rightText && <span>{row.rightText}</span>}
                {row.showArrow && <Chevron />}
              </div>
            )}
          </>
        )

        if (row.to) {
          return (
            <Link key={row.id} to={row.to} className='ios-list-row ios-list-row--interactive'>
              {content}
            </Link>
          )
        }

        if (row.href) {
          return (
            <a
              key={row.id}
              href={row.href}
              className='ios-list-row ios-list-row--interactive'
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noopener noreferrer' : undefined}
            >
              {content}
            </a>
          )
        }

        if (onItemClick) {
          return (
            <button
              key={row.id}
              type='button'
              className='ios-list-row ios-list-row--interactive'
              onClick={() => onItemClick(item)}
            >
              {content}
            </button>
          )
        }

        return (
          <div key={row.id} className='ios-list-row'>
            {content}
          </div>
        )
      })}
    </div>
  )
}

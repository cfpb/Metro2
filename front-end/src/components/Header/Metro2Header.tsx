import {
  type LinkProperties,
  Button,
  Link as DSRLink,
  Header
} from '@cfpb/design-system-react'
import type { LinkProps } from '@tanstack/react-router'
import DOMPurify from 'dompurify'
import { ReactElement } from 'react'
const isShowCFPBHeader =
  import.meta.env.VITE_SHOW_CFPB_HEADER === 'true' ? true : false

interface HeaderProps {
  showCFPBHeader?: boolean
}

type HeaderLinkType = Omit<LinkProperties & LinkProps, 'preload'>
const headerLinkContent = DOMPurify.sanitize(
  import.meta.env.VITE_HEADER_LINKS as string,
  { ALLOWED_TAGS: [] }
)

let headerLinks = [] as HeaderLinkType[]
try {
  headerLinks = JSON.parse(headerLinkContent) as HeaderLinkType[]
} catch (error) {
  // eslint-disable-next-line no-console
  console.log(error)
}

export function Metro2Header({ showCFPBHeader = false }: HeaderProps): ReactElement {
  const links =
    Array.isArray(headerLinks) && headerLinks.length > 0
      ? headerLinks.map(link => {
          const { label, to, isButton, ...others } = link
          return (
            <>
              {isButton ? (
                <Button
                  appearance={'secondary'}
                  label={label}
                  onClick={(): void => {
                    window.open(to)
                  }}
                  key={label}
                />
              ) : (
                <DSRLink
                  key={label}
                  label={label}
                  to={to}
                  activeProps={{ className: 'nav-item active' }}
                  {...others}
                />
              )}
            </>
          )
        })
      : undefined

  return showCFPBHeader ? (
    <Header href='/' links={links} />
  ) : (
    <header className='row row--action' data-testid='metro2-header'>
      <h1 className='h4 u-mb0'>
        <DSRLink to='/' className='a-link'>
          Metro2 Evaluator Tool
        </DSRLink>
      </h1>
      <div className='links'>{links}</div>
    </header>
  )
}

export const M2Header = <Metro2Header showCFPBHeader={isShowCFPBHeader} />

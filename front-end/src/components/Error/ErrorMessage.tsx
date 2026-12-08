import { ButtonGroup, Link } from '@cfpb/design-system-react'
import { useRouterState } from '@tanstack/react-router'
import type { ReactElement } from 'react'
import { ReactNode } from 'react'
import './ErrorMessage.scss'

interface ErrorMessageProperties {
  title: string
  description: string
  type?: string
  primaryAction?: ReactNode
  emailSubject?: string
  isEmailLinkButton?: boolean
}

export default function ErrorMessage({
  title,
  description,
  type = '500',
  primaryAction,
  emailSubject,
  isEmailLinkButton = true
}: ErrorMessageProperties): ReactElement {
  const router = useRouterState()
  const currentPath = router.location.pathname
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
  const subject = emailSubject ?? `${type}%20Error%20at%20%22${currentPath}%22`

  return (
    <div className='error-container row row--content' data-testid='error-container'>
      <div data-testid='error-message' className='error-message'>
        <h2 data-testid='error-title' className='h1'>
          {title}
        </h2>
        <p data-testid='error-description'>{description}</p>
        <ButtonGroup>
          {primaryAction ? (
            <>{primaryAction}</>
          ) : (
            <Link isButton to='/' data-testid='back-button'>
              Back to Metro 2 home page
            </Link>
          )}
          {adminEmail ? (
            <Link
              isButton={isEmailLinkButton}
              iconRight='email'
              to={`mailto:${adminEmail ?? ''}?subject=${subject}`}
              data-testid='contact-link'>
              Contact an administrator
            </Link>
          ) : undefined}
        </ButtonGroup>
      </div>
    </div>
  )
}

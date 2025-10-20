import React from 'react'
import { LoginLayout } from './LoginLayout'
import { FindUs } from './FindUs'
import { QZone } from './QZone'

export const RightAside = () => {
  return (
    <div >
        <LoginLayout></LoginLayout>
        <FindUs></FindUs>
        <QZone></QZone>
    </div>
  )
}

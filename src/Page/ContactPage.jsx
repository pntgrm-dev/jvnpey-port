import React from 'react'
import PageComponent from '../PageComponent'
import useProfileStore from '../Store/getProfile'

const ContactPage = () => {
  const { profile, fetchProfile } = useProfileStore();
  return (
    <PageComponent title="Contact">
      <div className="w-full min-w-0 px-2 py-2 md:p-4 description break-words [overflow-wrap:anywhere]" dangerouslySetInnerHTML={{ __html: profile?.Contact }}>
      </div>
    </PageComponent>
  )
}

export default ContactPage
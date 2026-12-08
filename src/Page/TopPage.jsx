import React, { useEffect } from 'react'
import useWorkStore from '../Store/getWorks'
import useProfileStore from '../Store/getProfile'
import PageComponent from '../PageComponent'

const TopPage = () => {
  const { works, isLoading, error } = useWorkStore();
  const { profile, fetchProfile } = useProfileStore();

  useEffect(() => {
    if (!profile) fetchProfile();
  }, [fetchProfile, profile]);

  return (
    <PageComponent title="Home">
      <div className="w-full space-y-1 px-2 max-w-lg min-w-0 break-words [overflow-wrap:anywhere]">
        {profile?.Home && (
          <div
            className="description prose prose-sm text-text-gray"
            dangerouslySetInnerHTML={{ __html: profile.Home }}
          />
        )}
      </div>
    </PageComponent>
  );
}

export default TopPage




import { useEffect, useState } from "react";
import { apiService, AXIOS_METHODS } from "@/lib/axios-config";
import { ENDPOINTS } from "@/lib/endpoints";
import { type ParsedError } from "@/lib/error-handler";
import { useAuth, type CurrentUser } from "@/contexts/authContext";
import PageLayout from "@/components/shared/PageLayout";


const Profile = () => {
  const { currentUser } = useAuth()
  const [userData, setUserData] = useState<CurrentUser | null>(null);
  const [_apiError, setApiError] = useState<ParsedError | null>(null);

useEffect(() => {
  if(currentUser?._id) {
    apiService({
      method: AXIOS_METHODS.GET,
      endpoint: ENDPOINTS.USER.PROFILE(currentUser?._id),
      onSuccess: (responseData: CurrentUser) => {
        console.log("set current user", responseData)
        setUserData(responseData);
      },
      onError: (error) => {
        setApiError(error);
      },
    });
  }
}
, [currentUser?._id]);
console.log("userData", userData)

  return (
       <PageLayout>
         <div className="p-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
             Profile
          </h2>
          {userData && (
            <div>
            <PropertyView property={{id: 'name', value: userData.name, label: 'Name'}} />
            <PropertyView property={{id: 'email', value: userData.email, label: 'Email'}} />
            </div>

            
          )}
        </div>
      </div>
       </PageLayout>
  );
};

export default Profile;

const PropertyView = ({
    property,
  }: {
    property: { id: string; value?: string | string[]; label: string }
  }) => {
    return (
      <div key={property.id} className='flex items-center gap-2'>
        <span className='text-sm font-medium text-gray-500 capitalize'>
          {property.label}
        </span>
        <div className='flex items-center space-x-2'>

              <span
                className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                  property.id === 'priority'
                    ? 'bg-red-50 text-red-700'
                    : property.id === 'status'
                    ? 'bg-yellow-50 text-yellow-700'
                    : 'bg-gray-50 text-gray-700'
                }`}
              >
                {property.value ?? 'N/A'}
              </span>
            
          
        </div>
      </div>
    )
  }
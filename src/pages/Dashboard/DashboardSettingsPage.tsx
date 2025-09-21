const DashboardSettingsPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Account Settings
                    </h3>
                    <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>Manage your account preferences and settings.</p>
                    </div>

                    <div className="mt-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-medium text-gray-900">Email Notifications</h4>
                                <p className="text-sm text-gray-500">Receive email notifications for new comments and likes</p>
                            </div>
                            <button
                                type="button"
                                className="bg-blue-600 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"></span>
                            </button>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-medium text-gray-900">Marketing Emails</h4>
                                <p className="text-sm text-gray-500">Receive emails about new features and promotions</p>
                            </div>
                            <button
                                type="button"
                                className="bg-gray-200 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Privacy Settings
                    </h3>
                    <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>Control who can see your profile and posts.</p>
                    </div>

                    <div className="mt-6">
                        <label className="text-base font-medium text-gray-900">Profile Visibility</label>
                        <p className="text-sm leading-5 text-gray-500">Who can see your profile information?</p>
                        <fieldset className="mt-4">
                            <legend className="sr-only">Privacy level</legend>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <input
                                        id="privacy-public"
                                        name="privacy-level"
                                        type="radio"
                                        defaultChecked
                                        className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                                    />
                                    <label htmlFor="privacy-public" className="ml-3 block text-sm font-medium text-gray-700">
                                        Public
                                    </label>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        id="privacy-private"
                                        name="privacy-level"
                                        type="radio"
                                        className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                                    />
                                    <label htmlFor="privacy-private" className="ml-3 block text-sm font-medium text-gray-700">
                                        Private
                                    </label>
                                </div>
                            </div>
                        </fieldset>
                    </div>
                </div>
            </div>

            <div className="bg-red-50 shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-red-900">
                        Danger Zone
                    </h3>
                    <div className="mt-2 max-w-xl text-sm text-red-700">
                        <p>Permanently delete your account and all associated data.</p>
                    </div>
                    <div className="mt-5">
                        <button
                            type="button"
                            className="bg-red-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardSettingsPage
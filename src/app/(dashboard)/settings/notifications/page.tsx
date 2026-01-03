import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export default function NotificationSettingsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Notification Preferences</h1>

      <Card className="divide-y divide-gray-100">
        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900">New Response Alerts</h3>
            <p className="text-sm text-gray-500">Get notified when someone completes your survey</p>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900">Weekly Summary</h3>
            <p className="text-sm text-gray-500">Receive a weekly digest of your survey performance</p>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900">Product Updates</h3>
            <p className="text-sm text-gray-500">Stay up to date with new features and improvements</p>
          </div>
          <Switch />
        </div>

        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900">Security Alerts</h3>
            <p className="text-sm text-gray-500">Get notified about suspicious activity on your account</p>
          </div>
          <Switch defaultChecked disabled />
        </div>
      </Card>
    </div>
  )
}

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ComponentShowcase } from "@/components/styleguide/ComponentShowcase"
import { ColorPalette } from "@/components/styleguide/ColorPalette"
import { TypographyShowcase } from "@/components/styleguide/TypographyShowcase"
import { IconGrid } from "@/components/styleguide/IconGrid"
// UI Components for showcase
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Mail, AlertCircle, Info } from "lucide-react"

export default function StyleGuidePage() {
  return (
    <div className="container mx-auto py-10 space-y-8 max-w-7xl">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Design System</h1>
          <Badge variant="outline" className="text-xs">
            v1.0.0
          </Badge>
        </div>
        <p className="text-slate-500 text-lg">
          A comprehensive guide to Super Survey's design system and UI components.
        </p>
      </div>

      <Tabs defaultValue="components" className="space-y-8">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent space-x-6">
          <TabsTrigger
            value="components"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#00a368] data-[state=active]:bg-transparent px-4 py-3"
          >
            Components
          </TabsTrigger>
          <TabsTrigger
            value="colors"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#00a368] data-[state=active]:bg-transparent px-4 py-3"
          >
            Colors
          </TabsTrigger>
          <TabsTrigger
            value="typography"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#00a368] data-[state=active]:bg-transparent px-4 py-3"
          >
            Typography
          </TabsTrigger>
          <TabsTrigger
            value="icons"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#00a368] data-[state=active]:bg-transparent px-4 py-3"
          >
            Icons
          </TabsTrigger>
        </TabsList>

        <TabsContent value="components" className="space-y-10">
          {/* Buttons */}
          <section id="buttons" className="space-y-6">
            <h2 className="text-2xl font-bold">Buttons</h2>
            <Separator />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ComponentShowcase
                title="Button Variants"
                description="Primary, secondary, outline, ghost, and link styles."
                code={`<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive">Destructive</Button>`}
              >
                <div className="flex flex-wrap gap-4">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </ComponentShowcase>

              <ComponentShowcase
                title="Button Sizes"
                description="Default, sm, lg, and icon sizes."
                code={`<Button size="lg">Large Button</Button>
<Button>Default Button</Button>
<Button size="sm">Small Button</Button>
<Button size="icon"><Mail className="h-4 w-4" /></Button>`}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="lg">Large Button</Button>
                  <Button>Default Button</Button>
                  <Button size="sm">Small Button</Button>
                  <Button size="icon">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </ComponentShowcase>
            </div>
          </section>

          {/* Form Elements */}
          <section id="forms" className="space-y-6">
            <h2 className="text-2xl font-bold">Form Elements</h2>
            <Separator />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ComponentShowcase
                title="Input Fields"
                description="Standard text inputs with various states."
                code={`<Input placeholder="Default input" />
<Input placeholder="Disabled input" disabled />
<div className="space-y-2">
  <Label>With Label</Label>
  <Input placeholder="Enter your email" />
</div>`}
              >
                <div className="space-y-4 w-full max-w-sm">
                  <Input placeholder="Default input" />
                  <Input placeholder="Disabled input" disabled />
                  <div className="space-y-2">
                    <Label>With Label</Label>
                    <Input placeholder="Enter your email" />
                  </div>
                </div>
              </ComponentShowcase>

              <ComponentShowcase
                title="Selection Controls"
                description="Checkbox, Radio, and Switch components."
                code={`<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>

<RadioGroup defaultValue="option-one">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-two" id="option-two" />
    <Label htmlFor="option-two">Option Two</Label>
  </div>
</RadioGroup>

<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">Airplane Mode</Label>
</div>`}
              >
                <div className="space-y-6">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms">Accept terms and conditions</Label>
                  </div>

                  <RadioGroup defaultValue="option-one">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Option One</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option-two" id="option-two" />
                      <Label htmlFor="option-two">Option Two</Label>
                    </div>
                  </RadioGroup>

                  <div className="flex items-center space-x-2">
                    <Switch id="airplane-mode" />
                    <Label htmlFor="airplane-mode">Airplane Mode</Label>
                  </div>
                </div>
              </ComponentShowcase>

              <ComponentShowcase
                title="Select & Textarea"
                description="Dropdown selection and multi-line text input."
                code={`<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="orange">Orange</SelectItem>
  </SelectContent>
</Select>

<Textarea placeholder="Type your message here." />`}
              >
                <div className="space-y-4 w-full max-w-sm">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apple">Apple</SelectItem>
                      <SelectItem value="banana">Banana</SelectItem>
                      <SelectItem value="orange">Orange</SelectItem>
                    </SelectContent>
                  </Select>

                  <Textarea placeholder="Type your message here." />
                </div>
              </ComponentShowcase>
            </div>
          </section>

          {/* Feedback & Status */}
          <section id="feedback" className="space-y-6">
            <h2 className="text-2xl font-bold">Feedback & Status</h2>
            <Separator />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ComponentShowcase
                title="Alerts"
                description="Callout components for user attention."
                code={`<Alert>
  <Info className="h-4 w-4" />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the cli.
  </AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Your session has expired. Please log in again.
  </AlertDescription>
</Alert>`}
              >
                <div className="space-y-4 w-full">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Heads up!</AlertTitle>
                    <AlertDescription>You can add components to your app using the cli.</AlertDescription>
                  </Alert>

                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
                  </Alert>
                </div>
              </ComponentShowcase>

              <ComponentShowcase
                title="Badges"
                description="Status indicators and labels."
                code={`<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>`}
              >
                <div className="flex flex-wrap gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              </ComponentShowcase>

              <ComponentShowcase
                title="Progress & Loading"
                description="Indicators for loading states and progress."
                code={`<Progress value={33} />
<div className="flex items-center space-x-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>`}
              >
                <div className="space-y-8 w-full">
                  <Progress value={33} />

                  <div className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[250px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </div>
                </div>
              </ComponentShowcase>
            </div>
          </section>

          {/* Data Display */}
          <section id="data-display" className="space-y-6">
            <h2 className="text-2xl font-bold">Data Display</h2>
            <Separator />
            <div className="grid grid-cols-1 gap-6">
              <ComponentShowcase
                title="Cards"
                description="Container for content and actions."
                code={`<Card className="w-[350px]">
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one-click.</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>`}
              >
                <Card className="w-full max-w-[350px]">
                  <CardHeader>
                    <CardTitle>Create project</CardTitle>
                    <CardDescription>Deploy your new project in one-click.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid w-full items-center gap-4">
                      <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Name of your project" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Cancel</Button>
                    <Button>Deploy</Button>
                  </CardFooter>
                </Card>
              </ComponentShowcase>

              <ComponentShowcase
                title="Table"
                description="Responsive data table."
                code={`<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow>
      <TableCell className="font-medium">INV002</TableCell>
      <TableCell>Pending</TableCell>
      <TableCell>PayPal</TableCell>
      <TableCell className="text-right">$150.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">INV001</TableCell>
                      <TableCell>
                        <Badge variant="success">Paid</Badge>
                      </TableCell>
                      <TableCell>Credit Card</TableCell>
                      <TableCell className="text-right">$250.00</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">INV002</TableCell>
                      <TableCell>
                        <Badge variant="warning">Pending</Badge>
                      </TableCell>
                      <TableCell>PayPal</TableCell>
                      <TableCell className="text-right">$150.00</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">INV003</TableCell>
                      <TableCell>
                        <Badge variant="outline">Unpaid</Badge>
                      </TableCell>
                      <TableCell>Bank Transfer</TableCell>
                      <TableCell className="text-right">$350.00</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </ComponentShowcase>
            </div>
          </section>

          {/* Avatars */}
          <section id="avatars" className="space-y-6">
            <h2 className="text-2xl font-bold">Avatars</h2>
            <Separator />
            <ComponentShowcase
              title="Avatar"
              description="User profile images and fallbacks."
              code={`<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

<Avatar>
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`}
            >
              <div className="flex gap-4">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-[#00a368] text-white">SS</AvatarFallback>
                </Avatar>
              </div>
            </ComponentShowcase>
          </section>
        </TabsContent>

        <TabsContent value="colors">
          <ColorPalette />
        </TabsContent>

        <TabsContent value="typography">
          <TypographyShowcase />
        </TabsContent>

        <TabsContent value="icons">
          <IconGrid />
        </TabsContent>
      </Tabs>
    </div>
  )
}

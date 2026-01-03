import { readdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';

// Map of capitalized imports to lowercase
const importMap = {
  '@/components/ui/Alert': '@/components/ui/alert',
  '@/components/ui/Avatar': '@/components/ui/avatar',
  '@/components/ui/Badge': '@/components/ui/badge',
  '@/components/ui/Button': '@/components/ui/button',
  '@/components/ui/Card': '@/components/ui/card',
  '@/components/ui/Checkbox': '@/components/ui/checkbox',
  '@/components/ui/Dialog': '@/components/ui/dialog',
  '@/components/ui/Dropdown': '@/components/ui/dropdown-menu',
  '@/components/ui/Input': '@/components/ui/input',
  '@/components/ui/Label': '@/components/ui/label',
  '@/components/ui/Popover': '@/components/ui/popover',
  '@/components/ui/Progress': '@/components/ui/progress',
  '@/components/ui/RadioGroup': '@/components/ui/radio-group',
  '@/components/ui/Select': '@/components/ui/select',
  '@/components/ui/Separator': '@/components/ui/separator',
  '@/components/ui/Skeleton': '@/components/ui/skeleton',
  '@/components/ui/Switch': '@/components/ui/switch',
  '@/components/ui/Table': '@/components/ui/table',
  '@/components/ui/Tabs': '@/components/ui/tabs',
  '@/components/ui/Textarea': '@/components/ui/textarea',
  '@/components/ui/Toast': '@/components/ui/toast',
  '@/components/ui/Tooltip': '@/components/ui/tooltip',
  '../ui/Button': '../ui/button',
  '../ui/Card': '../ui/card',
  '../ui/Input': '../ui/input',
  '../ui/Switch': '../ui/switch',
  '../ui/Select': '../ui/select',
  '../ui/Badge': '../ui/badge',
  '../ui/Checkbox': '../ui/checkbox',
  '../ui/Textarea': '../ui/textarea',
  '../ui/Avatar': '../ui/avatar',
  '../ui/Alert': '../ui/alert',
};

async function* walkDir(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
        yield* walkDir(path);
      }
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      yield path;
    }
  }
}

async function fixImports() {
  let fixedCount = 0;
  
  for await (const filePath of walkDir('src')) {
    let content = await readFile(filePath, 'utf-8');
    let modified = false;
    
    for (const [oldImport, newImport] of Object.entries(importMap)) {
      const oldPattern = new RegExp(oldImport.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      if (oldPattern.test(content)) {
        content = content.replace(oldPattern, newImport);
        modified = true;
      }
    }
    
    if (modified) {
      await writeFile(filePath, content, 'utf-8');
      console.log(`Fixed imports in: ${filePath}`);
      fixedCount++;
    }
  }
  
  console.log(`\nTotal files fixed: ${fixedCount}`);
}

fixImports().catch(console.error);

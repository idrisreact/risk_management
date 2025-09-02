import { useState } from 'react'
import { Slider } from '@/components/ui/slider'

export function SliderDemo() {
  const [value, setValue] = useState([50])
  const [rangeValue, setRangeValue] = useState([25, 75])

  return (
    <div className="space-y-8 p-6">
      <div>
        <h3 className="text-lg font-medium mb-4">Single Value Slider</h3>
        <div className="space-y-2">
          <Slider
            value={value}
            onValueChange={setValue}
            max={100}
            min={0}
            step={1}
            className="w-full"
          />
          <p className="text-sm text-gray-600">Value: {value[0]}</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">Range Slider</h3>
        <div className="space-y-2">
          <Slider
            value={rangeValue}
            onValueChange={setRangeValue}
            max={100}
            min={0}
            step={1}
            className="w-full"
          />
          <p className="text-sm text-gray-600">
            Range: {rangeValue[0]} - {rangeValue[1]}
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">Price Range Slider (£)</h3>
        <div className="space-y-2">
          <Slider
            defaultValue={[20, 80]}
            max={200}
            min={0}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>£0</span>
            <span>£200</span>
          </div>
        </div>
      </div>
    </div>
  )
}
'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker } from 'react-day-picker';

import { cn } from '../utils';
import { buttonVariants } from './button';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-0 rounded-lg bg-transparent text-main', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-center pt-1 relative items-center text-main',
        caption_label: 'text-purple-500 font-bold',
        nav: 'space-x-1 flex items-center',
        nav_button: cn('h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 text-purple-500'),
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1 text-main',
        head_row: 'flex',
        head_cell: 'text-gray-500 rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-9 w-9 text-center text-sm relative p-0 focus-within:relative focus-within:z-20 text-main [&:has([aria-selected])]:bg-transparent',
        day: cn(
          'h-9 w-9 p-0 font-normal text-sm aria-selected:opacity-100 rounded-md hover:bg-purple-100 text-main'
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-purple-100 text-purple-900 hover:bg-purple-200 hover:text-purple-900 rounded-md focus:bg-purple-100 focus:text-purple-900',
        day_today: 'bg-gray-100',
        day_outside: 'text-purple-200',
        day_disabled: 'opacity-50',
        day_range_middle: 'aria-selected:bg-purple-50 aria-selected:text-purple-900 rounded-none',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
        ...props.components,
      }}
      {...props}
    />
  );
}
Calendar.displayName = 'Calendar';

export { Calendar };

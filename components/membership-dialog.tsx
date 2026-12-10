"use client"
import { useDirection } from "@base-ui/react/direction-provider"
import { X } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
export function MembershipDialog({
  trigger,
  triggerClassName = "",
  title,
  description,
  children,
}: {
  trigger: ReactNode
  triggerClassName?: string
  title: string
  description: string
  children: ReactNode
}) {
  const direction = useDirection()
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            className={`dialog-trigger ${triggerClassName}`}
          />
        }
      >
        {trigger}
      </DialogTrigger>
      <DialogContent
        className="membership-dialog ring-0"
        showCloseButton={false}
      >
        <DialogClose
          render={
            <Button
              variant="ghost"
              size="icon"
              className="dialog-close"
              aria-label={direction === "rtl" ? "إغلاق" : "Close"}
            />
          }
        >
          <X size={20} />
        </DialogClose>
        <DialogHeader>
          <DialogTitle className="dialog-title">{title}</DialogTitle>
          <DialogDescription className="dialog-description">
            {description}
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

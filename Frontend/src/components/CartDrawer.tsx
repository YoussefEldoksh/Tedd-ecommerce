import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

function CartDrawer() {
  return (
    <Drawer direction="top">
      <DrawerTrigger>Open Cart</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Your Cart</DrawerTitle>
        </DrawerHeader>
        {/* your cart content here */}
      </DrawerContent>
    </Drawer>
  )
}

export default CartDrawer;
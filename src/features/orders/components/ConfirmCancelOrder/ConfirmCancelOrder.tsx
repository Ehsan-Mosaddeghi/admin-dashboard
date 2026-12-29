import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import { useCancelOrder } from "@/features/orders/hooks/useCancelOrder";

type ConfirmCancelOrderProps = {
  orderId: string;
  onCloseModal?: () => void;
};

function ConfirmCancelOrder({
  orderId,
  onCloseModal,
}: ConfirmCancelOrderProps) {
  const { cancelOrderFn, isCancelling } = useCancelOrder();

  return (
    <>
      <Modal.Header>Cancel Order</Modal.Header>
      <Modal.Body>
        Cancel the order with this ID: {orderId} ?
        <Modal.Footer>
          <Button variant="ghost" size="md" onClick={onCloseModal}>
            Close
          </Button>

          <Button
            variant="destructive"
            size="md"
            onClick={() => cancelOrderFn(orderId, { onSuccess: onCloseModal })}
            disabled={isCancelling}
          >
            {isCancelling ? "Cancelling order..." : "Cancel Order"}
          </Button>
        </Modal.Footer>
      </Modal.Body>
    </>
  );
}

export default ConfirmCancelOrder;

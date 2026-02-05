class AgricSmartContract {
    constructor() {
        this.batches = new Map();
        this.nextId = 1;
    }

    createShipment(product, qty) {
        const id = this.nextId++;
        // FIX 6: Always store as Integer
        const batch = { id, product, initialQty: parseInt(qty), status: "IN_TRANSIT" };
        this.batches.set(id, batch);
        return { success: true, batch };
    }

    verify(id, received, outgoing) {
        const batch = this.batches.get(parseInt(id));
        if (!batch) return { success: false, message: "ID not found!" };

        const r = parseInt(received);
        const o = parseInt(outgoing);

        // THE EQUALITY CHECK
        if (r !== batch.initialQty) {
            return { success: false, message: `Farmer sent ${batch.initialQty}, Warehouse claimed ${r}.` };
        }
        if (o !== r) {
            return { success: false, message: "Correction Needed: Outgoing must match Received." };
        }

        batch.status = "VERIFIED";
        return { success: true, batch };
    }
}
module.exports = AgricSmartContract;
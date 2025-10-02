const { Transaction, SystemProgram, LAMPORTS_PER_SOL, sendAndConfirmTransaction, Connection, clusterApiUrl } = require("@solana/web3.js");
import "dotenv/config";
import { airdropIfRequired, getKeypairFromEnvironment } from "@solana-developers/helpers";

const transaction = new Transaction();

const keypair = getKeypairFromEnvironment("SECRET_KEY");
const sendSolInstruction = SystemProgram.transfer({
    fromPubkey: keypair.publicKey,
    toPubkey: "9ARLXGkj8zM6DJajXgwa4hffiDu2ghGQa1zQiWiCK37q",
    lamports: LAMPORTS_PER_SOL * .001
});
transaction.add(sendSolInstruction);

const connection = new Connection(clusterApiUrl("devnet"));
const signature = await sendAndConfirmTransaction(connection, transaction, [keypair]);

await airdropIfRequired(connection, keypair.publicKey, 5 * LAMPORTS_PER_SOL, .5 * LAMPORTS_PER_SOL);

console.log(`signature: ${signature}`);
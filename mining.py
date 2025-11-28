import hashlib
import time

MAX_NONCE = 10000000 # Set a maximum attempt limit

def SHA256(text):
    """Calculates the SHA-256 hash of a string."""
    return hashlib.sha256(text.encode("ascii")).hexdigest()

def mine(block_number, transactions, previous_hash, prefix_zeros):
    """
    Simulates the Proof-of-Work mining process.
    The goal is to find a 'nonce' that makes the combined hash start with 'prefix_zeros'.
    """
    prefix_str = '0' * prefix_zeros
    print("-> Starting mining...")
    
    for nonce in range(MAX_NONCE):
        # The block header data + the nonce is what is hashed repeatedly
        text = str(block_number) + transactions + previous_hash + str(nonce)
        new_hash = SHA256(text)
        
        if new_hash.startswith(prefix_str):
            print(f"🎉 Successfully mined a block!")
            print(f"Nonce found: {nonce}")
            print(f"Hash value: {new_hash}")
            return new_hash

    # If the loop finishes without finding a valid nonce
    raise BaseException(f"Couldn't find correct hash after trying {MAX_NONCE} times")

if __name__ == '__main__':
    # --- Example Block Data ---
    # Real-world data is much more complex
    block_num = 684260
    # Simplified transactions string
    transactions = 'A->B->10 BTC, C->D->5 BTC' 
    # Example previous block hash (Real hash would be 64 characters long)
    prev_hash = '000000000000000000006bd3d6ef94d8a01de84e171d3553534783b128f06aad'
    
    # --- Difficulty Setting (for simulation) ---
    # Current Bitcoin difficulty requires a hash starting with *many* zeros (approx. 20)
    # We use 4 for a fast demonstration.
    difficulty_level = 4 

    start_time = time.time()
    
    # Run the mining simulation
    final_hash = mine(block_num, transactions, prev_hash, difficulty_level)
    
    time_taken = time.time() - start_time
    print(f"Mining simulation took: {time_taken:.4f} seconds.")
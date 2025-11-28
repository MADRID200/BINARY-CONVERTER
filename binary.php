<?php
    // --- PHP Logic for Decimal to Binary Conversion ---
    $decimal_input = '';
    $binary_result = '';
    $calculation_steps = [];
    $error_message = '';
    $is_submitted = false;

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $is_submitted = true;
        $input_val = $_POST['decimal_number'] ?? '';

        if (!is_numeric($input_val) || $input_val === '') {
            $error_message = 'Please enter a valid integer.';
        } else {
            // Validate and sanitize the integer
            $num = (int)$input_val;
            $decimal_input = $num;

            if ($num < 0) {
                $error_message = 'Positive integers only for this converter.';
            } else if ($num === 0) {
                $binary_result = '0';
                $calculation_steps[] = [
                    'dividend' => 0,
                    'quotient' => 0,
                    'remainder' => 0
                ];
            } else {
                $current = $num;
                $temp_binary = '';

                while ($current > 0) {
                    $quotient = floor($current / 2);
                    $remainder = $current % 2;
                    
                    $calculation_steps[] = [
                        'dividend' => $current,
                        'quotient' => $quotient,
                        'remainder' => $remainder
                    ];

                    $temp_binary = $remainder . $temp_binary;
                    $current = $quotient;
                }

                $binary_result = $temp_binary;
            }
        }
    }
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Decimal to Binary Converter</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        /* Custom styles for the purple and black theme */
        :root {
            --primary-purple: #a855f7; /* Tailwind 'violet-500' */
            --secondary-purple: #8b5cf6; /* Tailwind 'violet-600' */
            --dark-background: #111827; /* Tailwind 'gray-900' */
            --card-background: #1f2937; /* Tailwind 'gray-800' */
        }
        
        body {
            background: var(--dark-background);
            background-image: linear-gradient(135deg, rgba(17, 24, 39, 1) 0%, rgba(31, 29, 41, 1) 50%, rgba(55, 48, 70, 0.5) 100%);
            min-height: 100vh;
            color: #f3f4f6;
            font-family: sans-serif;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: 2rem;
        }

        .card {
            background-color: var(--card-background);
            border: 1px solid #374151; /* gray-700 */
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1);
        }

        .input-style {
            background-color: #0d0d12;
            border-color: var(--secondary-purple);
            color: var(--primary-purple);
        }

        .result-box {
            background-color: #252530;
            border-color: #4b5563; /* gray-600 */
            color: #10b981; /* emerald-500 */
        }
        
        .btn-primary {
            background-image: linear-gradient(to right, var(--primary-purple) 0%, var(--secondary-purple) 100%);
            transition: all 0.2s ease-in-out;
        }
        
        .btn-primary:hover {
            box-shadow: 0 4px 15px rgba(168, 85, 247, 0.5);
            transform: translateY(-1px);
        }

        .step-table th {
            border-bottom: 2px solid var(--secondary-purple);
        }

        .step-table td {
            border-bottom: 1px solid #374151;
        }
    </style>
</head>
<body>

    <div class="w-full max-w-xl space-y-8">
        
        <!-- Header -->
        <header class="text-center pb-6 border-b border-gray-700/50">
            <h1 class="text-4xl font-extrabold bg-clip-text text-transparent" 
                style="background-image: linear-gradient(to right, #f8fafc, var(--primary-purple));">
                Decimal to Binary Converter
            </h1>
            <p class="text-gray-400 mt-2">Server-Side Conversion with PHP</p>
        </header>

        <!-- Input Card -->
        <div class="card rounded-xl p-6 space-y-6">
            <form method="POST" action="">
                <label for="decimal_number" class="block text-sm font-medium text-gray-300 mb-2">
                    Enter Decimal Number (Base 10)
                </label>
                <input
                    type="text"
                    id="decimal_number"
                    name="decimal_number"
                    value="<?php echo htmlspecialchars($decimal_input); ?>"
                    placeholder="e.g. 150"
                    required
                    pattern="^\d+$"
                    title="Positive integers only"
                    class="w-full input-style rounded-lg px-4 py-3 text-2xl font-mono focus:ring-2 focus:ring-violet-400 focus:outline-none transition"
                />

                <?php if ($error_message): ?>
                    <p class="text-red-400 mt-2 text-sm font-semibold"><?php echo htmlspecialchars($error_message); ?></p>
                <?php endif; ?>

                <button type="submit" class="w-full mt-6 btn-primary text-white font-bold py-3 rounded-lg text-lg">
                    Convert to Binary
                </button>
            </form>
        </div>

        <!-- Result and Steps Card -->
        <?php if ($is_submitted && !$error_message): ?>
            <div class="card rounded-xl p-6 space-y-6">
                
                <!-- Result Display -->
                <div class="space-y-2">
                    <h2 class="text-lg font-semibold text-gray-300">Binary Result (Base 2)</h2>
                    <div class="w-full result-box border rounded-lg px-4 py-3 text-center overflow-x-auto">
                        <span class="text-3xl font-mono font-bold tracking-wider">
                            <?php echo $binary_result; ?>
                        </span>
                    </div>
                </div>

                <!-- Calculation Steps -->
                <div class="space-y-4">
                    <h2 class="text-lg font-semibold text-gray-300 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-violet-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        Calculation Steps (Repeated Division)
                    </h2>
                    
                    <div class="overflow-x-auto">
                        <table class="w-full text-left step-table font-mono text-sm">
                            <thead>
                                <tr>
                                    <th class="py-2 pr-4 text-gray-400">Operation</th>
                                    <th class="py-2 pr-4 text-gray-400">Quotient</th>
                                    <th class="py-2 text-gray-400 text-right">Remainder (Bit)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php 
                                    $num_steps = count($calculation_steps);
                                    foreach (array_reverse($calculation_steps) as $index => $step): 
                                        $bit_class = $index === 0 ? 'text-emerald-400 font-extrabold' : 'text-violet-300';
                                        $label = '';
                                        if ($index === 0) {
                                            $label = ' (LSB)'; // First remainder calculated is the LSB (read from bottom)
                                        } else if ($index === $num_steps - 1) {
                                            $label = ' (MSB)'; // Last remainder calculated is the MSB (read from top)
                                        }
                                ?>
                                    <tr class="hover:bg-gray-700/50 transition-colors">
                                        <td class="py-3 pr-4"><?php echo $step['dividend']; ?> &divide; 2</td>
                                        <td class="py-3 pr-4"><?php echo $step['quotient']; ?></td>
                                        <td class="py-3 text-right">
                                            <span class="<?php echo $bit_class; ?>">
                                                <?php echo $step['remainder']; ?>
                                            </span>
                                            <span class="text-gray-500 text-xs"><?php echo $label; ?></span>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        <?php endif; ?>

    </div>
    
</body>
</html>
# HEIC Converter

A simple Node.js command-line tool to convert HEIC images to JPG or PNG format. Perfect for converting iPhone photos to web-compatible formats.

## Features

- Convert single or multiple HEIC files
- Support for both JPG and PNG output formats
- Batch processing with "convert all" option
- Organized input/output folder structure
- List available files before conversion
- High-quality output with configurable JPEG quality

## Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd heic-converter
```

2. Install dependencies:
```bash
npm install
```

3. The `input/` and `output/` folders will be created automatically when you run the converter for the first time.

## Usage

### Basic Usage
Place your HEIC files in the `input/` folder, then run:

```bash
# Convert a single file to JPG (default)
node convert.js photo.heic

# Convert to PNG instead
node convert.js photo.heic png
```

### Multiple Files
```bash
# Convert specific files
node convert.js photo1.heic photo2.heic photo3.heic

# Convert specific files to PNG
node convert.js photo1.heic photo2.heic png
```

### Batch Operations
```bash
# Convert all HEIC files in input folder
node convert.js all

# Convert all to PNG
node convert.js all png

# List all available HEIC files
node convert.js list
```

## Folder Structure

```
heic-converter/
├── convert.js          # Main conversion script
├── package.json        # Dependencies
├── input/              # Drop HEIC files here
├── output/             # Converted files appear here
└── README.md           # This file
```

## Output Quality

- **JPG**: 90% quality (configurable in code)
- **PNG**: Lossless compression

## Supported Formats

- **Input**: HEIC files
- **Output**: JPG, PNG

## Examples

```bash
# Convert vacation photo to JPG
node convert.js vacation.heic

# Convert multiple photos to PNG
node convert.js img1.heic img2.heic img3.heic png

# Convert everything in input folder
node convert.js all

# See what files are available to convert
node convert.js list
```

## Requirements

- Node.js (version 12 or higher)
- HEIC files (typically from iPhone/iPad cameras)

## Dependencies

- [heic-convert](https://www.npmjs.com/package/heic-convert) - Reliable HEIC to JPG/PNG conversion

## Troubleshooting

### "No such file or directory" error
Make sure your HEIC file is in the `input/` folder and the filename is correct.

### "output format needs to be one of [JPEG,PNG]" error
This usually means there's a format specification issue. Try running just:
```bash
node convert.js yourfile.heic
```

### Large files taking a long time
HEIC conversion can be CPU-intensive for very large images. This is normal behavior.

## Contributing

Feel free to submit issues, feature requests, or pull requests!

## License

MIT License - feel free to use this for personal or commercial projects.
import { useState } from "react";
import Cropper from "react-easy-crop";

function ImageCropModal({ image, onCancel, onCrop }) {

    const [crop, setCrop] = useState({
        x: 0,
        y: 0
    });

    const [zoom, setZoom] = useState(1);

    const [croppedAreaPixels, setCroppedAreaPixels] =
        useState(null);


    const onCropComplete = (croppedArea, croppedAreaPixels) => {

        setCroppedAreaPixels(croppedAreaPixels);

    };


    const createCroppedImage = async () => {

        try {

            const croppedFile =
                await getCroppedImg(
                    image,
                    croppedAreaPixels
                );

            onCrop(croppedFile);

        } catch (error) {

            console.error(
                "Crop error:",
                error
            );

            alert("Unable to crop image.");

        }

    };


    return (

        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
                background: "rgba(0, 0, 0, 0.75)",
                zIndex: 9999
            }}
        >

            <div
                className="bg-white rounded shadow-lg"
                style={{
                    width: "520px",
                    maxWidth: "95%",
                    overflow: "hidden"
                }}
            >

                {/* HEADER */}

                <div
                    className="d-flex justify-content-between align-items-center p-3 border-bottom"
                >

                    <h5 className="mb-0 fw-bold">
                        ✂️ Crop Employee Photo
                    </h5>

                    <button
                        type="button"
                        className="btn-close"
                        onClick={onCancel}
                    >
                    </button>

                </div>


                {/* CROP AREA */}

                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "400px",
                        background: "#222"
                    }}
                >

                    <Cropper
                        image={image}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        cropShape="round"
                        showGrid={true}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropComplete}
                    />

                </div>


                {/* ZOOM */}

                <div className="p-3">

                    <div className="d-flex justify-content-between">

                        <label className="form-label fw-bold">
                            Zoom
                        </label>

                        <span className="text-muted">
                            {zoom.toFixed(1)}x
                        </span>

                    </div>

                    <input
                        type="range"
                        min="1"
                        max="3"
                        step="0.1"
                        value={zoom}
                        onChange={(e) =>
                            setZoom(
                                Number(e.target.value)
                            )
                        }
                        className="form-range"
                    />

                </div>


                {/* BUTTONS */}

                <div
                    className="p-3 border-top d-flex justify-content-end"
                >

                    <button
                        type="button"
                        className="btn btn-secondary me-2"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={createCroppedImage}
                    >
                        ✂️ Crop & Use Photo
                    </button>

                </div>

            </div>

        </div>

    );

}


/*
=========================================================
CREATE CROPPED IMAGE
=========================================================
*/

async function getCroppedImg(
    imageSrc,
    pixelCrop
) {

    const image =
        await createImage(imageSrc);

    const canvas =
        document.createElement("canvas");

    const ctx =
        canvas.getContext("2d");


    canvas.width =
        pixelCrop.width;

    canvas.height =
        pixelCrop.height;


    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
    );


    return new Promise(
        (resolve, reject) => {

            canvas.toBlob(
                (blob) => {

                    if (!blob) {

                        reject(
                            new Error(
                                "Canvas is empty"
                            )
                        );

                        return;
                    }


                    const file =
                        new File(
                            [blob],
                            "employee-photo.jpg",
                            {
                                type: "image/jpeg"
                            }
                        );


                    resolve(file);

                },
                "image/jpeg",
                0.90
            );

        }
    );

}


/*
=========================================================
CREATE IMAGE
=========================================================
*/

function createImage(url) {

    return new Promise(
        (resolve, reject) => {

            const image =
                new Image();


            image.addEventListener(
                "load",
                () => resolve(image)
            );


            image.addEventListener(
                "error",
                (error) => reject(error)
            );


            image.setAttribute(
                "crossOrigin",
                "anonymous"
            );


            image.src = url;

        }
    );

}


export default ImageCropModal;